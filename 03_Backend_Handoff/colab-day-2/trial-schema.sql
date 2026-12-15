create schema if not exists colab_trial;
revoke all on schema colab_trial from public, anon, authenticated;
create table colab_trial.runs (id uuid primary key default gen_random_uuid(), opened_at timestamptz not null default now(), closed_at timestamptz);
create unique index colab_one_open_run on colab_trial.runs ((true)) where closed_at is null;
insert into colab_trial.runs default values;
create table colab_trial.ids (id text primary key, role text not null check(role in ('learner','facilitator')));
insert into colab_trial.ids select 'colab'||lpad(n::text,3,'0'),'learner' from generate_series(1,50) n;
insert into colab_trial.ids select 'facil'||lpad(n::text,3,'0'),'facilitator' from generate_series(1,10) n;
create table colab_trial.sessions (token_hash bytea primary key, run_id uuid not null references colab_trial.runs, id text not null references colab_trial.ids, expires timestamptz not null);
create table colab_trial.attempts (id text primary key references colab_trial.ids, started timestamptz not null, attempts int not null);
create table colab_trial.learners (run_id uuid references colab_trial.runs, id text references colab_trial.ids, seen timestamptz not null default now(), typed timestamptz, stickers jsonb not null default '{}', sticker_version timestamptz, forms jsonb not null default '{"opening":{},"card":{}}', primary key(run_id,id));
create function public.colab_trial_call(p_action text,p_token text default null,p_data jsonb default '{}') returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 current_run uuid; actor text; actor_role text; secret_token text; learner text; current_time_iso timestamptz := statement_timestamp();
 row_data colab_trial.learners%rowtype; tries int; checkpoint text; color text; payload jsonb; since_time timestamptz;
begin
 select id into current_run from colab_trial.runs where closed_at is null for share;
 if current_run is null then return '{"status":503,"body":{"error":"run_closed"}}'; end if;
 if p_action in ('login','facil/login') then
  actor := p_data->>'id';
  select role into actor_role from colab_trial.ids where id=actor;
  if actor_role is distinct from (case when p_action='login' then 'learner' else 'facilitator' end) then return '{"status":401,"body":{"error":"bad_login"}}'; end if;
  insert into colab_trial.attempts as a values (actor,current_time_iso,1)
   on conflict(id) do update set started=case when a.started < current_time_iso-interval '5 minutes' then current_time_iso else a.started end,
   attempts=case when a.started < current_time_iso-interval '5 minutes' then 1 else least(a.attempts+1,6) end returning attempts into tries;
  if tries>5 then return '{"status":429,"body":{"error":"too_many_tries"}}'; end if;
  if not public.colab_verify_workshop_code(p_data->>'code') then return '{"status":401,"body":{"error":"bad_login"}}'; end if;
  delete from colab_trial.attempts where id=actor;
  delete from colab_trial.sessions where id=actor and expires<=current_time_iso;
  secret_token := encode(extensions.gen_random_bytes(32),'hex');
  insert into colab_trial.sessions values(extensions.digest(secret_token,'sha256'),current_run,actor,current_time_iso+interval '12 hours');
  if actor_role='learner' then
   insert into colab_trial.learners(run_id,id,seen) values(current_run,actor,current_time_iso) on conflict (run_id,id) do update set seen=excluded.seen;
  end if;
  return jsonb_build_object('status',200,'body',jsonb_build_object('id',actor,'token',secret_token));
 end if;
 if p_token is null or p_token !~ '^[a-f0-9]{64}$' then return '{"status":401,"body":{}}'; end if;
 select s.id,i.role into actor,actor_role from colab_trial.sessions s join colab_trial.ids i on i.id=s.id
  where s.token_hash=extensions.digest(p_token,'sha256') and s.expires>current_time_iso and s.run_id=current_run;
 if actor is null or actor_role is distinct from (case when left(p_action,6)='facil/' then 'facilitator' else 'learner' end) then return '{"status":401,"body":{}}'; end if;
 learner := coalesce(p_data->>'id',actor);
 if actor_role='learner' and learner<>actor then return '{"status":404,"body":{"error":"unknown_id"}}'; end if;
 if p_action='join' then return jsonb_build_object('status',200,'body',jsonb_build_object('id',actor)); end if;
 if p_action='facil/roster' then
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'lastSeen',seen,'lastTyped',typed,'stickers',stickers) order by id),'[]') into payload from colab_trial.learners where run_id=current_run;
  return jsonb_build_object('status',200,'body',jsonb_build_object('learners',payload,'serverTime',current_time_iso));
 end if;
 select * into row_data from colab_trial.learners where run_id=current_run and id=learner;
 if not found then return '{"status":404,"body":{"error":"unknown_id"}}'; end if;
 if p_action='status' then
  update colab_trial.learners set seen=current_time_iso where run_id=current_run and id=actor and seen < current_time_iso-interval '25 seconds';
  begin since_time := (p_data->>'since')::timestamptz; exception when invalid_datetime_format or datetime_field_overflow then since_time := null; end;
  if since_time is not null and since_time <= current_time_iso and coalesce(row_data.sticker_version,'-infinity') < since_time then return '{"status":304}'; end if;
  return jsonb_build_object('status',200,'body',jsonb_build_object('stickers',row_data.stickers,'serverTime',current_time_iso));
 elsif p_action='sync' then
  payload := p_data->'forms';
  if payload is null or jsonb_typeof(payload)<>'object' or octet_length(payload::text)>262144
   or (payload ? 'opening' and jsonb_typeof(payload->'opening')<>'object')
   or (payload ? 'card' and jsonb_typeof(payload->'card')<>'object') then return '{"status":400,"body":{"error":"bad_forms"}}'; end if;
  update colab_trial.learners set forms=forms||payload,typed=current_time_iso where run_id=current_run and id=actor and forms is distinct from (forms||payload);
  return '{"status":200,"body":{}}';
 elsif p_action in ('deck','facil/learner') then
  return jsonb_build_object('status',200,'body',jsonb_build_object('id',learner,'run',current_run,'lastSeen',row_data.seen,'lastTyped',row_data.typed,'stickers',row_data.stickers,'forms',row_data.forms));
 elsif p_action='facil/sticker' then
  checkpoint := p_data->>'checkpoint'; color := p_data->>'color';
  if checkpoint is null or checkpoint !~ '^s[1-9][0-9]?$' or not (p_data ? 'color') or (color is not null and color not in ('green','yellow','red')) then return '{"status":400,"body":{"error":"bad_sticker"}}'; end if;
  update colab_trial.learners set stickers=case when color is null then stickers-checkpoint else stickers||jsonb_build_object(checkpoint,jsonb_build_object('color',color,'at',clock_timestamp(),'by',actor)) end,
    sticker_version=clock_timestamp() where run_id=current_run and id=learner returning stickers into payload;
  return jsonb_build_object('status',200,'body',jsonb_build_object('stickers',payload));
 end if;
 return '{"status":404,"body":{}}';
end $$;
revoke all on function public.colab_trial_call(text,text,jsonb) from public, anon, authenticated;
grant execute on function public.colab_trial_call(text,text,jsonb) to anon;
