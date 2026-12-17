-- REVIEW PROPOSAL ONLY. Requires the owner's explicit approval before live use.
-- Existing-project upgrade, not a bootstrap: no IDs, runs or answer rows are seeded/deleted.
-- No workshop code or hash is included or returned.
begin;
set local lock_timeout = '5s';
set local statement_timeout = '30s';

-- Abort atomically if the known existing project's prerequisites are absent.
do $$
begin
  if to_regclass('colab_trial.runs') is null
     or to_regclass('colab_trial.ids') is null
     or to_regclass('colab_trial.sessions') is null
     or to_regclass('colab_trial.attempts') is null
     or to_regclass('colab_trial.learners') is null
     or to_regclass('public.colab_workshop_access') is null then
    raise exception 'Missing existing CoLab project tables; inspect before applying';
  end if;
  if not exists (select 1 from public.colab_workshop_access where workshop='day2') then
    raise exception 'Workshop verifier is not configured; owner must configure it';
  end if;
end $$;

create or replace function public.colab_trial_call(
  p_action text, p_token text default null, p_data jsonb default '{}'
) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
  current_run uuid; actor text; actor_role text; secret_token text; learner text;
  current_time_iso timestamptz; row_data colab_trial.learners%rowtype;
  tries int; checkpoint text; color text; payload jsonb; since_time timestamptz;
  submitted_code text; valid_code boolean; merged_forms jsonb;
begin
  if p_action is null or p_action not in
    ('login','facil/login','join','status','sync','deck','facil/roster','facil/learner','facil/sticker') then
    return '{"status":404,"body":{}}';
  end if;
  if p_data is null or jsonb_typeof(p_data) is distinct from 'object'
     or octet_length(p_data::text)>270336 then
    return '{"status":400,"body":{"error":"bad_request"}}';
  end if;
  select id into current_run from colab_trial.runs where closed_at is null for share;
  if current_run is null then return '{"status":503,"body":{"error":"run_closed"}}'; end if;

  if p_action in ('login','facil/login') then
    actor := p_data->>'id';
    -- Serialize login for this ID, including a successful attempt's reset.
    -- No IP or device identifiers are stored.
    select role into actor_role from colab_trial.ids where id=actor for update;
    if actor_role is distinct from
      (case when p_action='login' then 'learner' else 'facilitator' end) then
      return '{"status":401,"body":{"error":"bad_login"}}';
    end if;
    current_time_iso := clock_timestamp();
    insert into colab_trial.attempts as a values(actor,current_time_iso,1)
      on conflict(id) do update set
        started=case when a.started <= current_time_iso-interval '5 minutes' then current_time_iso else a.started end,
        attempts=case when a.started <= current_time_iso-interval '5 minutes' then 1 else least(a.attempts+1,6) end
      returning attempts into tries;
    if tries>5 then return '{"status":429,"body":{"error":"too_many_tries"}}'; end if;
    -- Inline the existing verifier. Fail closed for missing/null/oversized codes.
    -- The crypt result never leaves this function.
    submitted_code := p_data->>'code';
    select coalesce((select case
      when submitted_code is not null and octet_length(submitted_code) between 1 and 64
      then code_hash=extensions.crypt(submitted_code,code_hash) else false end
      from public.colab_workshop_access where workshop='day2'),false) into valid_code;
    if valid_code is not true then return '{"status":401,"body":{"error":"bad_login"}}'; end if;
    delete from colab_trial.attempts where id=actor;
    current_time_iso := clock_timestamp();
    delete from colab_trial.sessions where id=actor and expires<=current_time_iso;
    secret_token := encode(extensions.gen_random_bytes(32),'hex');
    insert into colab_trial.sessions values
      (extensions.digest(secret_token,'sha256'),current_run,actor,current_time_iso+interval '12 hours');
    if actor_role='learner' then
      insert into colab_trial.learners(run_id,id,seen) values(current_run,actor,current_time_iso)
        on conflict(run_id,id) do update set seen=excluded.seen;
    end if;
    return jsonb_build_object('status',200,'body',jsonb_build_object('id',actor,'token',secret_token));
  end if;

  current_time_iso := clock_timestamp();
  if p_token is null or p_token !~ '^[a-f0-9]{64}$' then return '{"status":401,"body":{}}'; end if;
  select s.id,i.role into actor,actor_role
    from colab_trial.sessions s join colab_trial.ids i on i.id=s.id
    where s.token_hash=extensions.digest(p_token,'sha256')
      and s.expires>current_time_iso and s.run_id=current_run;
  if actor is null or actor_role is distinct from
    (case when left(p_action,6)='facil/' then 'facilitator' else 'learner' end) then
    return '{"status":401,"body":{}}';
  end if;
  learner := coalesce(p_data->>'id',actor);
  if actor_role='learner' and learner<>actor then
    return '{"status":404,"body":{"error":"unknown_id"}}';
  end if;
  if p_action='join' then
    return jsonb_build_object('status',200,'body',jsonb_build_object('id',actor));
  end if;
  if p_action='facil/roster' then
    select coalesce(jsonb_agg(jsonb_build_object(
      'id',id,'name',coalesce(forms->'opening'->>'nm',''),
      'lastSeen',seen,'lastTyped',typed,'stickers',stickers) order by id),'[]')
      into payload from colab_trial.learners where run_id=current_run;
    return jsonb_build_object('status',200,'body',jsonb_build_object('learners',payload,'serverTime',clock_timestamp()));
  end if;

  -- Row lock gives each write a fresh timestamp after competing writes complete.
  -- JSON merging therefore cannot overwrite a concurrent sticker or other form object.
  select * into row_data from colab_trial.learners
    where run_id=current_run and id=learner for update;
  if not found then return '{"status":404,"body":{"error":"unknown_id"}}'; end if;
  current_time_iso := clock_timestamp();
  if p_action='status' then
    update colab_trial.learners set seen=current_time_iso
      where run_id=current_run and id=actor and seen<current_time_iso-interval '25 seconds';
    begin
      since_time := (p_data->>'since')::timestamptz;
    exception when invalid_datetime_format or datetime_field_overflow then since_time := null;
    end;
    if since_time is not null and since_time<=current_time_iso
       and coalesce(row_data.sticker_version,'-infinity')<since_time then return '{"status":304}'; end if;
    return jsonb_build_object('status',200,'body',jsonb_build_object('stickers',row_data.stickers,'serverTime',current_time_iso));
  elsif p_action='sync' then
    payload := p_data->'forms';
    if payload is null or jsonb_typeof(payload) is distinct from 'object'
       or octet_length(payload::text)>262144
       or (payload ? 'opening' and jsonb_typeof(payload->'opening') is distinct from 'object')
       or (payload ? 'card' and jsonb_typeof(payload->'card') is distinct from 'object') then
      return '{"status":400,"body":{"error":"bad_forms"}}';
    end if;
    merged_forms := row_data.forms||payload;
    -- Keep retired/unknown fields for export; explicit empty strings/arrays still clear active answers.
    if payload ? 'opening' then
      merged_forms := jsonb_set(merged_forms,'{opening}',coalesce(row_data.forms->'opening','{}')||(payload->'opening'));
    end if;
    if payload ? 'card' then
      merged_forms := jsonb_set(merged_forms,'{card}',coalesce(row_data.forms->'card','{}')||(payload->'card'));
    end if;
    if octet_length(merged_forms::text)>262144 then return '{"status":400,"body":{"error":"bad_forms"}}'; end if;
    update colab_trial.learners set forms=merged_forms,typed=current_time_iso
      where run_id=current_run and id=actor and forms is distinct from merged_forms;
    return '{"status":200,"body":{}}';
  elsif p_action in ('deck','facil/learner') then
    return jsonb_build_object('status',200,'body',jsonb_build_object(
      'id',learner,'run',current_run,'lastSeen',row_data.seen,'lastTyped',row_data.typed,
      'stickers',row_data.stickers,'forms',row_data.forms));
  elsif p_action='facil/sticker' then
    checkpoint := p_data->>'checkpoint'; color := p_data->>'color';
    if checkpoint is null or checkpoint !~ '^s[1-9][0-9]?$' or not(payload ? 'unused') and false then
      -- Kept separate from color validation so SQL NULL never skips validation.
      return '{"status":400,"body":{"error":"bad_sticker"}}';
    end if;
    if not(p_data ? 'color') or (color is not null and color not in ('green','yellow','red')) then
      return '{"status":400,"body":{"error":"bad_sticker"}}';
    end if;
    update colab_trial.learners set
      stickers=case when color is null then stickers-checkpoint else stickers||jsonb_build_object(
        checkpoint,jsonb_build_object('color',color,'at',current_time_iso,'by',actor)) end,
      sticker_version=current_time_iso where run_id=current_run and id=learner returning stickers into payload;
    return jsonb_build_object('status',200,'body',jsonb_build_object('stickers',payload));
  end if;
  return '{"status":404,"body":{}}';
end $$;

revoke all on function public.colab_trial_call(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.colab_trial_call(text,text,jsonb) to anon;

-- Retain old definitions and rows for recovery, but retire their API entry points.
do $$
begin
  if to_regprocedure('public.colab_verify_workshop_code(text)') is not null then
    revoke all on function public.colab_verify_workshop_code(text) from public,anon,authenticated;
    alter function public.colab_verify_workshop_code(text) security invoker;
  end if;
  if to_regprocedure('public.colab_browser_workbook(text,text,jsonb)') is not null then
    revoke all on function public.colab_browser_workbook(text,text,jsonb) from public,anon,authenticated;
    alter function public.colab_browser_workbook(text,text,jsonb) security invoker;
  end if;
end $$;

-- Only the single controlled RPC has API access. No direct reads of private forms or verifier.
revoke all on schema colab_trial from public,anon,authenticated;
revoke all on all tables in schema colab_trial from public,anon,authenticated;
alter table colab_trial.runs enable row level security;
alter table colab_trial.ids enable row level security;
alter table colab_trial.sessions enable row level security;
alter table colab_trial.attempts enable row level security;
alter table colab_trial.learners enable row level security;
revoke all on table public.colab_workshop_access from public,anon,authenticated;
alter table public.colab_workshop_access enable row level security;
do $$
begin
  if to_regclass('public.colab_browser_answers') is not null then
    revoke all on table public.colab_browser_answers from public,anon,authenticated;
    alter table public.colab_browser_answers enable row level security;
  end if;
  if to_regclass('public.colab_day2_answers') is not null then
    revoke all on table public.colab_day2_answers from public,anon,authenticated;
    alter table public.colab_day2_answers enable row level security;
  end if;
end $$;
commit;
