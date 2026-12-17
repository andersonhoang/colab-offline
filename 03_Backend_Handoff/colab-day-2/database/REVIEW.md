# Database change proposal — local only

Prepared 17 December 2026. **Not executed against any database.** No deployment, seed, reset, data export or deletion was performed.

## Current requirements

Learners work in their own deck. Testers use the builder's laptop, so no pairing columns/actions/IDs are added. JSON form storage already accommodates `opening.{nm,a,b,c,updated}` and the existing Sprint 2 card. The console will hide obsolete Opening decision and Sprint 3 fields; stored values remain available for historical export.

The roster receives one additive `name` property from `forms.opening.nm`. Existing request/response fields remain. No SQL column/schema change is needed for names, scope reminders or form carry-over: the latter remains client-side for offline use.

## Proposed changes

`proposed-existing-live-update.sql` is a transaction for the known existing project, not a fresh-project schema. It is rerunnable and does not create IDs/runs or remove rows. Missing prerequisite tables or workshop configuration cause an abort. A five-second lock timeout prevents waiting indefinitely on workshop traffic.

The existing main RPC is replaced, preserving preset IDs, server verification against the existing stored hash, five attempts in five minutes per known ID, hashed random sessions expiring after 12 hours, role/run checks, own-row learner isolation, joined-only roster, sticker history metadata and response envelopes. The verifier body moves inside the main RPC. The original helper and old workbook function remain stored but become SECURITY INVOKER with API execute access revoked. Only `colab_trial_call` remains a CoLab SECURITY DEFINER.

The proposal also revokes direct API access and enables RLS on private trial tables, the verifier table and the two old workbook tables. This disables the old auth-based design and workbook API without deleting their data. **Before approval, confirm no other application still depends on those legacy endpoints/tables.** The current Vercel trial uses the main RPC only. No change is made to extension functions or other applications' objects.

## Correctness and privacy review

- Login attempts serialize on the preset ID row. This prevents a concurrent successful login from deleting a competing failed request's attempt counter, which can occur in the original upsert/delete sequence. Unknown IDs still return a generic failure; the database limiter remains per known ID rather than per network address. The shared code plus learner IDs does not establish each participant's real-world identity; ID distribution remains a workshop operational responsibility.
- Missing/SQL-null/non-object request data and invalid/oversized forms fail closed. Unknown actions return 404. Unknown form keys are retained. JSON null nested forms are rejected.
- `opening` and `card` merge individually, preserving old/unknown keys when omitted. Explicit empty strings/arrays clear active answers. Partial incoming objects therefore cannot erase retired fields. Root unknown keys keep the original merge behavior. Both incoming and merged forms are bounded to 256 KiB; an existing historical row above this size needs separate review rather than silent truncation.
- Each learner write locks its row before computing timestamps. Sticker `at` and `sticker_version` use the same value; last completed writer wins. Poll timestamps cannot precede the sticker snapshot returned. Login `seen` uses the greater timestamp if another request completed while login waited. A run row shared lock retains existing run/reset exclusion behavior.
- Repeated unchanged sync does not change `typed`. No answers or secrets appear in logs added by this proposal; there are no logging additions. No telemetry, dependencies or third-party calls are added.
- PostgreSQL privilege and RLS effects still require a post-approval live advisor check. No workshop secret was entered, invented, printed or queried.

## Validation completed and limits

Read the deployment plan, handoff, fixed rules, trial schema and export/reset SQL. Reviewed against the manager's read-only live inventory: five trial tables and main RPC match the original trial; live IDs are 50 learners/10 facilitators; one run is open; the extra verifier/workbook functions are SECURITY DEFINER. Reviewed current Supabase function security guidance and changelog; current entries affecting Storage, SDKs and Edge Functions do not alter this SQL proposal.

Static checks confirmed transaction boundaries, main/legacy function privilege clauses, absence of ID/run seeds or destructive DDL, own-row checks and JSON preservation logic. **No PostgreSQL runtime, `psql`, Docker or Supabase CLI was found on PATH. Per the manager's direction, no runtime was installed. SQL parsing/execution, privilege enforcement, actual login, concurrent-request behavior and API behavior have not been tested.** Approval does not substitute for those tests.

## Approval and recovery

Before live use: capture a fresh read-only definition/privilege inventory and aggregate run/ID counts, confirm the correct project and legacy retirement scope, and obtain the owner's explicit yes describing the function replacement and privilege changes. Do not show code/hash/session/answer values in that inventory. Apply during a quiet period: in-flight calls to the old function could otherwise encounter the retired helper permission change. Stop on SQL errors; the transaction rolls back atomically. Never auto-retry a failed live mutation.

After an approved apply, run `post-apply-read-only-checks.sql`, run Supabase security advisors, then the authenticated preview dry run. The owner enters all credentials and workshop codes. Verify own-row isolation, expiry, incorrect/missing-code behavior and rate limiting, roster name, retained obsolete keys, unchanged `typed` on identical sync, sticker update/clear and run close/export/reset in a separately approved test workflow. Existing `run-export-reset.sql` remains unchanged and must not be run as part of this update.

For recovery before commit, `ROLLBACK` restores the transaction. After commit, restore the captured original main function/ACLs and legacy function security modes/ACLs only with another explicit approval. Avoid reviving the unrate-limited code oracle merely to recover the app: restoring the original main RPC requires its helper, so coordinate those definitions together. All rows remain stored. The repository trial schema is the original baseline, **not an automatically safe rollback script** because it seeds data and uses non-idempotent CREATE TABLE.

References: [Supabase database functions](https://supabase.com/docs/guides/database/functions), [Supabase changelog](https://supabase.com/changelog.md), [PostgreSQL PL/pgSQL statements](https://www.postgresql.org/docs/current/plpgsql-statements.html).
