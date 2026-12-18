# CoLab Day 2 backend — fast handoff

Updated 18 December 2026 (Singapore). Read this first. It summarizes this backend chat; do not reload the whole conversation or all historical notes.

## Current state

**The updated app is deployed to Production. Full authenticated workshop readiness is still unverified.**

- Learner: https://colab-day-2.vercel.app/
- Facilitator: https://colab-day-2.vercel.app/facilitator
- Workspace: `C:\Users\anderson\Documents\Anderson\COLAB PROJECT`, branch `main`.
- Latest Git commit checked: `6774d05` — rebuilt deck with card reuse/My card. Backend follow-up changes and release notes are still uncommitted/unpushed. Production was deployed directly from the approved six-file local bundle, so Git HEAD alone does not represent the running release.
- Vercel project: `prj_ZEpEY5nWakHkZ2lbn3X0w949rEBK`; team: `team_i6Z9C7hnQis0p7tHypYZnri9` (`andersonhma7-7197`).
- Current deployment: `dpl_6BMf8PLNBB8dNTUGiAbJxrunGGRs`, READY when checked; Node 24, function region sin1.
- Recorded previous deployment / rollback target: `dpl_33uMQaJyjz7UpzuAMwEpX6sBdCBE`. Rollback requires fresh explicit owner approval.
- Supabase project: `kpoqghhtlmuvckbhpely`; current run checked: `93022933-d44a-4970-af81-3fa3b54099d4` (open).

These are last-verified facts, not a promise that external state has not changed. Recheck only the state needed for the next action.

## What this chat completed

1. Integrated the already committed deck's card changes with the backend UI. Opening stores `nm, who, a, b, c, updated`. Mission adds `scope` and `_fromCard`; `task` remains the storage key for “User journey”. Mapping: `nm<-nm`, `user<-who`, `task<-a`, `exp<-b`, `scope<-c`.
2. Updated the shared badge to show `colab001 · Anna`, code only when name is empty, escaped display, long-name ellipsis, storage/focus refresh, and popup messages to the visible iframe. Fixed a browser-discovered first-click/focus issue. Compact placement clears the My card icon and Sprint 3 convention clock.
3. Updated facilitator fields/sample data for audience, scope and current labels. Verified sync/restore preserve new and unknown keys; old rows still load. Scope is already in the committed mission copy/log flow. No tester ID or cross-learner pairing added: testers use the builder laptop.
4. Confirmed live `forms` is JSONB and the existing main RPC merges whole form objects. **No migration was necessary.** Export already includes complete forms JSON. No run/export/reset was executed.
5. Changed `build-app.py` to package the current generated master only, without backup copies or implicitly rebuilding the master. Rebuilt the master only via the explicitly authorized builder after signal edits, then packaged it. Section/design-kit fingerprints stayed unchanged.
6. Updated all three test files; **29/29 passed**. Tested badge and popup locally in the browser at 1280x720, long-name ellipsis, and icon/clock spacing also at 640x360. This was a targeted shared-control review, not every animation of every slide.
7. Owner approved the exact prepared Production request. Uploaded six files and deployed; no database/environment/protection changes as part of that release. Signed-out HTTP checks passed: entry pages 200, private deck 303 to sign-in, status/roster 401, direct packaged HTML 404. Live facilitator response matched the approved file byte-for-byte. Runtime error/fatal query returned no groups for the checked window, limited to exercised paths.
8. **After deployment, owner separately approved clearing `colab001`.** Reset only that learner's current-run `forms` to `{"opening":{},"card":{}}`, `stickers` to `{}`, `typed` to NULL, and refreshed `sticker_version`. Follow-up query verified answers/stickers empty and typed cleared. Kept ID and learner row, sessions and other learners unchanged. This was a data reset, not a schema change. Browser-local copies were NOT cleared; an old open deck can autosave answers back.

## Where to work

Paths below are relative to the workspace; `app/` and `tests/` mean under `03_Backend_Handoff/colab-day-2/`.

| Purpose | Files |
| --- | --- |
| Editable shared badge | `01_Deck/build/signal.js`, `signal.css` |
| Generated master (never hand-edit) | `01_Deck/CoLab_Day2_Deck.html` |
| Package current master | `03_Backend_Handoff/colab-day-2/build-app.py` |
| Session/API proxy and personalized deck | `app/api/colab.js`, `app/lib/deck.js` |
| Learner and facilitator entry/UI | `app/public/index.html`, `app/public/facilitator.html` |
| Deployment routing | `app/vercel.json` |
| Regression tests | `tests/signal.test.js`, `carryover.test.js`, `backend.test.js` |
| Reference SQL, not automatically authoritative live state | `trial-schema.sql`, `run-export-reset.sql` in `colab-day-2/` |

Release bundle contains ONLY `api/colab.js`, `lib/deck.js`, `lib/CoLab_Day2_Deck.html`, `public/index.html`, `public/facilitator.html`, `vercel.json`. Do not upload repo sources, SQL, tests, review evidence or environment files.

Final released master/package SHA-256: `ba347f3d1188a37c43cf25f534b3693278c0b8a34f1fe18b3517b0b833c82bde`.

## Next steps, in order

1. Inspect `git status`; preserve the uncommitted backend/release work. Follow current owner/AGENTS instructions for checkpoints; this handoff does not authorize a commit or push. Do not rebuild or redeploy just to catch up.
2. Ask the owner to sign in themselves. Never type/read/retrieve their workshop code or credentials. Before live data-changing tests, agree on one disposable test learner and exact scope; `colab001` was deliberately cleared, so do not refill it without approval.
3. On the owner's device, avoid stale local answers for `colab001`: use a clean browser profile or clear only that learner/run's workshop storage with approval. Do not clear unrelated site/browser data. Verify the database is still empty before promising a clean presentation.
4. Complete an authenticated round trip: Opening name/audience/task/success/scope -> mission prefill/provenance -> edit -> save -> reload/second clean device -> facilitator fields -> approved export verification. Check badge popup and scope in builder/tester copy. Get approval before creating or deleting live data.
5. Finish the original plan's step 9 dry run: stickers set/change/clear, authorization boundaries, expiry/rate limit, offline recovery and agreed learner load. Read that checklist only when executing it; previous local/unit checks do not prove it passed.
6. Report exact results and limits to the owner. Owner handles final acceptance and Git commit/push unless newly authorized. No new release is needed unless testing finds a change to make.

## Read only as needed (context budget)

- **For next verification:** `colab-day-2/PRODUCTION_DEPLOYMENT_2026-12-18.md` (short release evidence), then relevant step 9 in `DEPLOY_PLAN_vercel_supabase.md` and fixed shapes in `Backend_facilitator_rules.md`.
- **For a code fix:** read only the relevant source/test from the table. Current mapping is already summarized above.
- **For release/rollback:** `colab-day-2/review-2026-12-18/production-request.json` records the executed six-file manifest/request; rehash before reusing. Screenshots: `mycard.png`, `production-sign-in.png` in the same folder.
- **For historic setup/security details:** `colab-day-2/PRODUCTION_DEPLOYMENT_2026-12-17.md`, `VERCEL_CONFIGURATION_2026-12-17.md`, and plan section 8. These are historical, not the current release.
- `colab-day-2/FOLLOWUP_2026-12-18.md` is the **predeployment** implementation review. Its “deployment pending” language was superseded by the Production release note and this handoff; do not redeploy because of it.

## Boundaries that still apply

- Every live Supabase change, Vercel deploy/environment change, and rollback needs explicit owner approval of the exact SQL/request/command. Prior approvals were for completed actions, not standing permission.
- Preset IDs, server-side code check, rate-limited login, expiring sessions and the single security-definer RPC remain the design. No analytics, external scripts or CDN dependencies; preserve offline use.
- No secrets in repo or output; `.env.example` placeholders only. User signs in and sets secrets themselves.
- Never hand-edit either generated deck, sections or design-kit files for a backend fix. Do not make backup copies. Shared signal changes require the owner's rebuild scope; package with `python 03_Backend_Handoff/colab-day-2/build-app.py` afterward.
- Connector available last used: `mcp__codex_apps__supabase_execute_sql` with explicit project ID; Vercel connector used for six-file upload/release. Discover current tools before assuming the older direct Supabase MCP still exists. Edge attachment failed; in-app browser worked. No credentials were entered by the agent.

**Fast resume instruction:** Read this file, inspect Git status, and continue authenticated verification with owner-approved test data. Do not reread the whole chat, rerun deployment, reset learners, or modify the database just to reorient.
