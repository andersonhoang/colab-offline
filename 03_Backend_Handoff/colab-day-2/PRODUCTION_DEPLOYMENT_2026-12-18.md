# Approved My card release

Owner explicitly approved the prepared Production deployment on 18 December 2026. No database, environment or access-setting changes authorized or proposed.

Before releasing, the Vercel connector confirmed project `prj_ZEpEY5nWakHkZ2lbn3X0w949rEBK` in team `team_i6Z9C7hnQis0p7tHypYZnri9`. Previous Production deployment: `dpl_33uMQaJyjz7UpzuAMwEpX6sBdCBE`, READY, URL `colab-day-2-3ka1k676d-andersonhma7-7197.vercel.app`. This is the recorded rollback target; rollback needs explicit approval.

The six application files exactly match the SHA-1 and byte sizes in `review-2026-12-18/production-request.json`. The local checks passed 29/29. Release uses the prepared connector request, with no Git commit/push.

## Deployment result

New deployment `dpl_6BMf8PLNBB8dNTUGiAbJxrunGGRs`, target Production, READY, no alias error. Vercel assigned both existing project aliases, including `colab-day-2.vercel.app`. Function region sin1. Build logs confirm exactly six deployment files downloaded and build/deployment completed; approximately 7.7 seconds from building to ready. Uploaded files match the approved manifest. No database, environment, protection, commit or push changes made.

## Verified after release

- Learner `/`: HTTP 200 and sign-in form present.
- `/facilitator`: HTTP 200; response bytes match the approved facilitator HTML.
- `/deck` without a session: HTTP 303 to `/`, private/no-store.
- Learner status and facilitator roster without sessions: HTTP 401, private/no-store.
- Direct `/lib/CoLab_Day2_Deck.html`: HTTP 404.
- Runtime error/fatal log count query for this deployment over the last 15 minutes returned no groups. Limited to the exercised signed-out paths.
- In-app browser shows the live learner sign-in form; screenshot `review-2026-12-18/production-sign-in.png`. Stopped before credentials. Edge attachment was unavailable due to the desktop browser integration, so the in-app browser was used.

No live data-changing tests were run. Authenticated new-field sync, restore, console/export and the original workshop dry run remain pending. The owner must enter their ID/code themselves before authenticated checks; any live data-changing tests require explicit scope/approval. This release is deployed, but full workshop readiness is not signed off.
