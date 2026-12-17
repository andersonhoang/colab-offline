-- READ ONLY. Run only after an explicitly approved live change.
-- No answer contents, tokens, code or code hash are returned.

-- Expected: unchanged existing ID counts (50 learner, 10 facilitator).
select role,count(*) as ids from colab_trial.ids group by role order by role;

-- Expected: same run IDs/counts as the immediately pre-apply snapshot.
select r.id,r.opened_at,r.closed_at,count(l.id) as joined
from colab_trial.runs r left join colab_trial.learners l on l.run_id=r.id
group by r.id,r.opened_at,r.closed_at order by r.opened_at;

-- Expected: exactly one CoLab SECURITY DEFINER: colab_trial_call.
-- anon execute only on main; PUBLIC/authenticated cannot execute these endpoints.
select p.oid::regprocedure::text as function,p.prosecdef as security_definer,
       p.proconfig,
       has_function_privilege('anon',p.oid,'EXECUTE') as anon_execute,
       has_function_privilege('authenticated',p.oid,'EXECUTE') as authenticated_execute,
       exists (select 1 from aclexplode(coalesce(p.proacl,acldefault('f',p.proowner))) a
               where a.grantee=0 and a.privilege_type='EXECUTE') as public_execute
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname in ('public','colab_trial') and p.proname like 'colab%'
order by 1;

-- Expected: no API-role direct table privileges; RLS true on these tables.
select n.nspname as schema,c.relname as table,c.relrowsecurity as rls,
       has_table_privilege('anon',c.oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') as anon_table_access,
       has_table_privilege('authenticated',c.oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') as authenticated_table_access
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where c.relkind in ('r','p') and (n.nspname='colab_trial'
  or (n.nspname='public' and c.relname in ('colab_workshop_access','colab_browser_answers','colab_day2_answers')))
order by 1,2;

-- Expected true: main function contains roster name, inline verifier and nested preservation.
-- Returns only booleans, never its code or stored access secrets.
select position('''name''' in p.prosrc)>0 as roster_name,
       position('extensions.crypt(submitted_code,code_hash)' in p.prosrc)>0 as inline_verifier,
       position('colab_verify_workshop_code(' in p.prosrc)=0 as no_helper_dependency,
       position('merged_forms' in p.prosrc)>0 as preserves_nested_fields
from pg_proc p where p.oid=to_regprocedure('public.colab_trial_call(text,text,jsonb)');
