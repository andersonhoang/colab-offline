-- Supabase SQL Editor, project CoLab Day 2.
-- Run step 1 at the end of the workshop. Save the resulting run ID.
update colab_trial.runs set closed_at = clock_timestamp()
where closed_at is null returning id, opened_at, closed_at;

-- Step 2: separately run this query and export its results as CSV.
-- Replace the placeholder with the closed run ID from step 1.
select id as learner_id, seen as last_seen, typed as last_typed,
       stickers, forms
from colab_trial.learners
where run_id = 'PASTE-CLOSED-RUN-ID'::uuid
order by id;

-- Step 3: after checking the CSV and row count, run this block separately.
-- The previous run stays archived. Its sessions cannot access the new run.
begin;
lock table colab_trial.runs in share row exclusive mode;
do $$
declare exported uuid := 'PASTE-VERIFIED-EXPORT-RUN-ID'::uuid;
begin
  if not exists (select 1 from colab_trial.runs where id=exported and closed_at is not null)
     or exported is distinct from (select id from colab_trial.runs order by opened_at desc limit 1) then
    raise exception 'Use the latest closed run ID after verifying its export';
  end if;
  delete from colab_trial.attempts;
  insert into colab_trial.runs default values;
end $$;
commit;
select r.id as active_run, count(l.id) as joined
from colab_trial.runs r left join colab_trial.learners l on l.run_id=r.id
where r.closed_at is null group by r.id;
