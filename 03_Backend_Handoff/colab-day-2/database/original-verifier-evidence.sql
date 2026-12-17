-- Evidence from the read-only live inventory, 2026-12-17.
-- REFERENCE ONLY. DO NOT EXECUTE: the proposal retires this helper's API access.
-- No actual workshop code/hash was retrieved or included.
-- Original characteristics: SQL, STABLE, SECURITY DEFINER, search_path=''.
-- Original anon EXECUTE allowed code guessing without the main RPC's rate limit.
-- Its stored body (no secret values):
/*
select coalesce((select case
  when p_code is not null and octet_length(p_code) between 1 and 64
  then code_hash = extensions.crypt(p_code,code_hash)
  else false end
  from public.colab_workshop_access where workshop='day2'),false);
*/
