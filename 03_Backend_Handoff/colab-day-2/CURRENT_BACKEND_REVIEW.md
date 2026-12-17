# Current backend adaptation — local draft

17 December 2026. **Database update and direct Production deployment now applied with the owner's approval.** Preview was explicitly skipped. See database/APPLIED_2026-12-17.md and PRODUCTION_DEPLOYMENT_2026-12-17.md for verified results and remaining limits. No commit or push has been performed. The full authenticated dry run remains pending the owner completing sign-in; workshop readiness is not signed off. The proposal and local-review sections below record the earlier assessment.

## Owner decisions

- Separate learner and facilitator pages; own signed-in learner deck and a separate projected copy.
- Prefill empty Sprint 2 name/task/expected fields from Opening; keep editable. Show Opening scope as a read-only reminder, never as Off limits.
- No pairing, tester IDs or cross-learner reads/writes. Testers work on the builder's laptop.
- Preserve the live preset IDs: 50 learners and 10 facilitators.
- Export to the owner and retain database records for 30 days after the workshop, then delete or anonymise with a separately approved operation. No retention deletion job is installed.
- Private internal experimental workshop. Vercel plan suitability/current limits still need checking before hosting.
- Table numbers deferred.

## Live inventory and differences

Project: CoLab Day 2 (`kpoqghhtlmuvckbhpely`). A read-only connection check returned 1. Five trial tables, columns, constraints and indexes match trial-schema.sql. There is one run and it is open. The main RPC body checksum matches the repo exactly after line-ending normalization. Private trial schema access is revoked from API roles; trial tables currently have no RLS.

Live-only components: the workshop verifier and hash table; legacy browser workbook function/table; older auth-based colab_day2_answers table. The verifier and legacy workbook are extra SECURITY DEFINER entry points callable by anon. The verifier can be called independently of the login limiter. No stored code/hash, sessions or learner answer rows were retrieved.

## Local changes

The latest build script already contains the navigation/present fixes mentioned as pending in the old deployment plan; it did not need those changes. The stale app/lib deck is replaced only by building from reviewed sections and copying the generated output. build-app.py backs up both generated files under 01_Deck/trials before each build.

Opening saves keep unknown keys. Sprint 2 carries name/task/expected into empty untouched fields and preserves deliberate edits/clears through _openingEdited metadata. Its scope reminder uses textContent and stays read-only. Test log records stay with the builder. Clearing must explicitly send empty rating/checkbox fields because the proposed database merge preserves omitted keys.

The console displays/searches names, shows the current four Opening fields and Sprint 2 mission/log fields, and removes obsolete Opening decisions and the Sprint 3 form block from display/sample data. Historical database fields are retained for export.

Signal integration now uses explicit window.colabTrial hooks, rather than a chain of silent string replacements. The renderer asserts its remaining configuration/storage hooks. Learner storage is scoped to run and learner. Unsynced local work is retained on reload; clean acknowledged storage is refreshed from the server. Signal sync is serialized and records the sent snapshot. Polling is 30 seconds normally and 5 seconds at Sprint 1 check-in; hidden tabs pause. A badge appears only after a successful status reply; later failures can mark it offline.

The API reads SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY from environment variables and returns an unavailable response when configuration is missing. Learner HttpOnly cookie and facilitator Bearer authentication remain separate. No third-party scripts, analytics, SDKs, CDN dependencies or autoplay audio were added.

## Proposed database changes — not applied

See database/proposed-existing-live-update.sql and database/REVIEW.md. No table-shape migration is required for the new form keys: forms are JSON. The proposal adds roster names and tightens existing authentication/permissions. It moves workshop verification into the main function, disables old helper/workbook API access while retaining definitions and rows, enables RLS and revokes direct API table access. Existing IDs, current run, saved forms, stickers and code hash stay intact. The proposal also addresses login attempt races, JSON-null validation and write timestamp ordering. Existing baseline trial-schema.sql remains a historical reference, not an upgrade or rollback script.

## Verification and limits

Final combined run: **17 tests passed, 0 failed** across backend.test.js, carryover.test.js and signal.test.js. Final rebuild passed; the master generated deck and packaged app/lib deck have identical SHA-256 hashes (57F4C246D7083BCAF9808E300B158AD191E69A0927F003F2361377586AF69817). Independent review's clear-selection defect was corrected and covered by a regression test. Generated historical whitespace produces five trailing-space notices in git diff --check; it has not been hand-edited out of generated HTML.

The generated deck builds successfully. backend.test.js checks personalized storage, safe embedded JSON, clean-server restore, preservation of dirty offline work and metadata, identifier validation, script syntax, console field cleanup, invalid API inputs and environment-only configuration. Specialist script behavior checks cover carry-over/edit/clear handling. Database SQL has had static/independent review only: no local PostgreSQL runtime is available and the proposal has not been executed.

Browser rendering is blocked in this session: Edge attachment returns a network-policy/update error; the in-app browser rejects file URLs. No visual screenshots, 1280x720 full-frame review, console logs in a rendered browser, mobile checks or reduced-motion rendering were completed. The deck remains a local draft pending those checks.

Offline claims are limited to keeping an already-open deck usable and retaining local edits. Cold navigation/reload without network is not verified or promised; no service-worker cache of personal forms is installed. Unsynced edits on different devices have no conflict-resolution workflow; restore preserves local dirty state and sync remains last writer wins. Avoid editing the same learner's deck on two devices simultaneously.

The preview dry run, real sign-in, incorrect-code/429 tests, expiry, cross-learner isolation at runtime, sticker propagation, 25-learner load run, physical phone and network interruption/recovery remain untested. They require explicit preview/deployment approval and the owner's secret entry. Run/export/reset has been inspected, not executed. No production readiness claim is made.

## Next approval

Before applying SQL, confirm the legacy systems can be disabled, capture a fresh metadata inventory, and obtain explicit approval for the exact proposal. After approval: apply once through the connector, verify function/table privileges and IDs/run aggregates, and run advisors. Ask the owner to set environment values themselves in Vercel, then separately obtain preview deployment and URL-sharing approval. Production requires a successful reported dry run and a further explicit yes.
