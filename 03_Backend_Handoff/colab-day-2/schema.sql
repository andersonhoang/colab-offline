create table public.colab_day2_answers (
  learner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  workbook text not null check (workbook in ('opening','mission')),
  field text not null check (field ~ '^[A-Za-z0-9_.]{1,64}$'),
  answer jsonb not null check (octet_length(answer::text) <= 32768),
  updated_at timestamptz not null default now(),
  primary key (learner_id, workbook, field)
);
alter table public.colab_day2_answers enable row level security;
revoke all on public.colab_day2_answers from public, anon, authenticated;
grant select, insert, update on public.colab_day2_answers to authenticated;
create policy own_answers on public.colab_day2_answers for all to authenticated
  using ((select auth.uid()) = learner_id and (select auth.jwt()->'app_metadata'->>'colab_day2') = 'true')
  with check ((select auth.uid()) = learner_id and (select auth.jwt()->'app_metadata'->>'colab_day2') = 'true');

