# Production deployment — authenticated dry run pending

The owner approved direct Production deployment, public workshop entry pages and sharing the learner/facilitator links. Preview was explicitly skipped. Deployment was created through the Vercel connector from six uploaded source files, without a git commit or push.

- Project: colab-day-2 (`prj_ZEpEY5nWakHkZ2lbn3X0w949rEBK`).
- Deployment: `dpl_33uMQaJyjz7UpzuAMwEpX6sBdCBE`, target Production, state READY, no alias error.
- Learner entry: https://colab-day-2.vercel.app/
- Facilitator entry: https://colab-day-2.vercel.app/facilitator
- Previous deployment retained by Vercel: `dpl_B9fZg4DUycGHPseWzRiRokBjBNYn`. Any rollback needs explicit approval.
- Function region sin1; Node 24 selected. Build succeeded and Vercel reported downloading six deployment files.
- Master/packaged deck SHA-256: 57F4C246D7083BCAF9808E300B158AD191E69A0927F003F2361377586AF69817.

Uploaded only api/colab.js, lib/deck.js, lib/CoLab_Day2_Deck.html, public/index.html, public/facilitator.html and vercel.json. No backups, test code, SQL, source documents, environment files or unused workbook adapter were uploaded.

## Verified live

Direct unauthenticated HTTP checks against both assigned project aliases confirmed the intended learner/facilitator HTML is served without a Vercel login. The main alias was checked separately after READY.

| Check | Actual result |
|---|---|
| Learner sign-in | 200, correct page |
| Facilitator entry | 200, current name-search console and API config |
| /deck without learner session | 303 to /, private/no-store |
| Learner status without session | 401 |
| Facilitator roster without session | 401 |
| Login with empty object (no code or preset ID submitted) | 401 bad_login, confirming the deployed API reaches Supabase |
| Sync array body | 400 bad_body |
| Direct /lib/CoLab_Day2_Deck.html access | 404 |
| External script tags on public entry pages | none found |

The deployment runtime-error query returned no error/fatal log groups for the queried 15-minute window. This is limited to the exercised unauthenticated paths, not proof of error-free operation. After the HTTP tests, database aggregates remained 3 learner rows, 4 sessions, 0 attempts and 1 open run.

Vercel authentication protection changed, as approved, from all_except_custom_domains to prod_deployment_urls_and_all_previews. Production project aliases are accessible to learners while preview/unique production deployment URLs retain Vercel protection. The workshop's ID/code checks remain enforced by the app. Web Analytics is disabled. No actual workshop code, facilitator/learner credentials or session tokens were entered or retrieved by the agent.

## Browser evidence and handoff

The in-app browser successfully opened the live learner entry page and a screenshot was inspected: the sign-in form rendered legibly at its default narrow viewport. Browser interaction stopped at sign-in, as instructed. That tab is retained for the owner to enter their ID and workshop code themselves. Earlier local-file browser review remains unperformed; this public page check does not replace it.

## Still required

The full authenticated workshop dry run has not passed. Owner must complete sign-in themselves before agent testing can continue. Remaining checks include actual learner/facilitator sessions, Opening-to-Sprint-2 carry-over, tester log persistence/clear/restore, real console roster names, sticker set/change/clear, unauthorized other-learner access with a valid learner session, incorrect-code/429, expiry, offline/recovery, mobile/device checks and the 25-learner load run. Each live data-changing test must stay within the owner's authorization and must not overwrite the existing three learners' work. No run/export/reset or retention deletion was performed.

The 17 local tests previously passed, but are not a substitute for these live checks. Production is deployed; workshop readiness is not yet signed off.
