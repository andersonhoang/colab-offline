# Deploy plan: CoLab Day 2 deck on Vercel + Supabase

Written 2026-12-17 by the Planner - Reviewer chat, for the AI that will do the backend and deploy work.
**Do not start until the product owner says so.** Anything marked **DECIDE** needs the product owner's answer first.

## 0. Ground rules for the implementing AI

- Read in this order: this file → `CURRENT_STATE_START_HERE.md` (the backend AI's live status) → `Backend_facilitator_rules.md` → the trial code in `colab-day-2/`.
- **Nothing goes live without the product owner's yes.** That covers deploying to Vercel, changing the live Supabase project, and sharing any URL.
- **Never type passwords, tokens or the workshop code.** The product owner signs in to Vercel and Supabase, and sets the secrets and environment variables themselves. Ask, then wait.
- Deck content is edited only in `01_Deck/sections/*_part_review.html`. Never hand-edit `01_Deck/CoLab_Day2_Deck.html`; it is built by `python 01_Deck/build/build_deck.py`. Deck edits go through the Slide Editor chat (see `AGENTS.md`).
- Learner forms can hold personal work details. Keep them in the project's Supabase only, no analytics, no third-party scripts.

## 1. What exists today

A working **trial** was built earlier (before the December deck rework). Keep its logic; it is the base.

| Piece | Where | What it does |
|---|---|---|
| Database | `colab-day-2/trial-schema.sql` | Schema `colab_trial`: `runs`, `ids` (`colab001…` learners, `facil001…` facilitators), `sessions` (hashed tokens, 12 h), `attempts` (5 tries per 5 min, then 429), `learners` (seen, typed, stickers, forms). One `security definer` function `public.colab_trial_call(action, token, data)` holds all the logic; only `anon` may execute it. |
| Workshop code check | `public.colab_verify_workshop_code(code)` | Called by the function above. **Not in the repo SQL.** Find it in the live project, write its definition (without the code value) into the repo, and keep the code itself as a secret. |
| Vercel function | `colab-day-2/app/api/colab.js` | Thin proxy to the RPC. Learners: sign in with ID + workshop code → HttpOnly cookie (12 h). Facilitators: Bearer token. Adds security headers. |
| Learner deck route | `colab-day-2/app/lib/deck.js` | `/deck` renders the built deck per learner: prefixes every storage key with run + ID, preloads saved forms, switches the sticker poll to 30 s (5 s while the Sprint 1 check-in slide is on screen). |
| Pages | `app/public/index.html` (learner sign-in), `app/public/facilitator.html` (console) | Console: roster with Red/Yellow/Green/Not checked filters, learner page with all forms, sticker buttons. |
| End of day | `colab-day-2/run-export-reset.sql` | Close the run → export CSV → open a new run. Old run stays archived. |
| Routing | `colab-day-2/app/vercel.json` | `/deck`, `/facilitator`, `/api/trial/*` rewrites. |

**Keep from the old logic (product owner's rules):** preset learner and facilitator IDs; one shared workshop code checked only on the server; rate-limited login; expiring sessions; a learner can only read and write their own row; facilitators read all rows and set stickers (last write wins, recorded with `by`); runs with export and reset; the deck keeps working offline (local storage), and the badge appears only when the server answers.

**Leftovers to clean up (DECIDE, recommended: remove):**
- `colab-day-2/schema.sql` (table `public.colab_day2_answers` tied to `auth.users`) and `app/lib/workbook.js` (posts to `action=answers`, a route `colab.js` does not have). This is a second, unfinished design. Use the `colab_trial` design only.
- `colab.js` hard-codes the Supabase URL and publishable key. Move both to Vercel environment variables (`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`). The publishable key is designed to be public, but environment variables make the switch between projects safe.

## 2. What changed in the deck since the trial (breaks things)

1. **The build script fails right now.** `build_deck.py` → `present()` patches `data-min="24"` and "About 4 minutes", which were on the deleted "Show your agent to your table" slide. Delete `present()`'s patches (as was done for `sprint3()`).
2. **The navigation is being rebuilt** (Sprint 2 pilot, then all sections): no control bar, a new stepper, a new counter. `build_deck.py` → `common()` patches the old counter, progress and fullscreen code with `must()`. These will fail and must be rewritten against the new navigation once the rollout lands. Keep the wrapper features: cross-section next/prev, deck-wide counter (`31 / 53`), position messages.
3. **`deck.js` patches `signal.js` with plain `.replace()`**, which fails silently when the text changes. Change every replace to assert (throw if the old text is missing), or move these changes into `signal.js` itself behind a `window.colabTrial` check. The second is cleaner.
4. **Form shapes changed.** Store unknown keys as before; update the console labels (section 4).
   - `opening`: now `{nm, a, b, c, updated}`. `nm` (name) is new and required on the slide. `acc`, `mod`, `rej` are gone.
   - `card` (Sprint 2): `{agent, user, task, nm, input, exp, off, "r1.line", "r1.match", "r1.wrong", "r2.typed", "r2.line", "r2.match", "r2.wrong", opinion, updated}`. Same as before.
   - Sprint 3 no longer saves anything. The pitch card was removed, so `feat`, `x1.*`, `x2.*`, `xop` are obsolete.
5. Speaker notes are gone from every section (no impact on the backend).

## 3. What must carry from slide to slide (the learner's thread)

Today all of this lives in each browser's local storage, per device. That breaks in three places: across devices, across the pair (builder and tester are different people), and in the facilitator's view.

| Data | Written on | Needed on | Today | Plan |
|---|---|---|---|---|
| Learner ID | Sign-in page | Every slide (badge, sync) | Cookie | Keep. |
| Name `opening.nm` | Opening · Your card | Sprint 2 card (`card.nm`), facilitator roster | Not carried | Prefill `card.nm` from `opening.nm` when empty. Show the name next to the ID in the console. |
| First scenario `opening.a` | Opening · Your card | Sprint 2 card "Task" | Not carried | **DECIDE:** prefill `card.task` when empty (recommended). |
| "It works when" `opening.b` | Opening · Your card | Sprint 2 card "Expected result" | Not carried | **DECIDE:** prefill `card.exp` when empty (recommended). |
| "Leave out" `opening.c` | Opening · Your card | Sprint 2 card | Not carried | Show as a read-only reminder only. It is scope, not "off limits". |
| Mission card (input, expected, off limits) | Sprint 2A · Build your card (the **builder**) | Sprint 2A · Tester's log (the **tester**, another person) | Copy button / shown on the builder's laptop | **DECIDE:** pair by ID. The tester enters the builder's ID once and the log slide shows the builder's card read-only. |
| Tester's log (`r1.*`, `r2.*`, opinion) | Tester's log (**tester's** deck) | Sprint 2B · Read your log and Prove it (**builder's** deck) | Only on the tester's device, so the builder sees "Nothing yet" | **This is the real gap.** Save the log against the builder's ID (the tester writes into the builder's `card.r*` fields through the pairing), so the builder's 2B slides fill in. |
| Card answers (user, task) | Sprint 2 | Sprint 3 · Prep your pitch ("Who is it for? What problem…") | Not carried | Optional: show the learner's own answers under the questions in their own deck. |
| Sticker `s1` | Facilitator console | Learner badge | Works | Keep. Sprint 1 check-in is still the only checkpoint. |
| Lunch "back at" time | Sprint 2 · Lunch | Same slide | Local only | Leave local; facilitator-wide setting not needed. |

**DECIDE first:** do learners open their own signed-in deck on their laptop (forms, badge, carry-over) while the facilitator projects a separate copy? The trial assumes yes. Everything in this table depends on it.

## 4. Facilitator console changes

- Opening card labels: `nm` "Name", `a` "My first working scenario is", `b` "It works when", `c` "For now, I will leave out". Remove Accepted/Modified/Rejected (`acc`, `mod`, `rej`).
- Remove the "Sprint 3 · New feature and visitor's log" block (`feat`, `x1.*`, `x2.*`, `xop`).
- Roster rows show the name (`opening.nm`) beside the ID, and search by either.
- If pairing is built (section 3): show "Tester: colab0xx" on the builder's page, and the log under the builder.
- Update the sample data in preview mode to match (it still shows `feat`, `x1.line`).
- Optional, later (DECIDE): a table number per learner, for the convention (8 tables of 4) and the nomination (own table only).

## 5. Architecture (keep the trial's shape)

- **Supabase:** all logic in the one `security definer` function, data in `colab_trial` tables, nothing else exposed to `anon`. Add new actions to the same function (`pair`, `card-of` for the tester read). Validate every input as the existing actions do.
- **Vercel:** static pages plus the one function `api/colab.js` (cookie for learners, Bearer for facilitators). The built deck is served only through `/deck` after sign-in.
- **Polling:** 30 s for learners, 5 s only on the check-in slide; form sync only on change. For 25 learners and 3 facilitators over 8 hours that is about 40,000 calls a day (24,000 learner polls, 17,000 console polls), inside the free tiers. Check the live pricing pages before the day.
- Free Supabase projects pause after a week idle. Open the project the day before.
- Vercel Hobby is for non-commercial use (**DECIDE:** is this workshop commercial?).

## 6. Steps for the implementing AI

1. **Read and inventory.** Compare the live Supabase project with `trial-schema.sql`. Report the differences, including `colab_verify_workshop_code`. Change nothing yet.
2. **Fix the build** (via Slide Editor): delete `present()` patches; after the navigation rollout, rewrite `common()` against the new code. Rebuild; the deck must build with no assert.
3. **Harden `deck.js`:** assert on every replace, or move the trial hooks into `signal.js`.
4. **Data shapes:** no migration needed (forms are jsonb). Update console labels and sample data (section 4).
5. **Carry-over, own deck** (needs the DECIDE answers): prefill `card.nm`, `card.task`, `card.exp` from `opening` when empty, on the client, so it works offline too.
6. **Pairing** (if approved): new RPC actions; the tester's log slide reads the builder's card and writes the log to the builder's row; the builder's 2B slides read it. A learner may only write `r1.*`, `r2.*`, `opinion` on their paired builder's row, and only while paired.
7. **Config:** environment variables for the Supabase URL and key; the product owner sets the workshop code and the secrets.
8. **Preview deploy** on Vercel (a preview URL, not production), after the product owner's yes.
9. **Dry run** (test plan in `Backend_implementation_plan_SUGGESTION.md` §6), plus:
   - sign in as `colab001`, fill the Opening card, and check that Sprint 2 prefills;
   - pair `colab001` (builder) with `colab002` (tester); the tester logs, and the builder's 2B shows it;
   - the console shows names, new labels and no Sprint 3 block;
   - wrong code → error, then 429 after 5 tries; a learner can't read another learner's card unless paired;
   - offline: the deck keeps working; the badge goes offline and recovers.
10. **Production deploy** only after the product owner signs off on the dry run.
11. **After the workshop:** run `run-export-reset.sql`; delete or anonymise within the agreed retention period.

## 7. Decisions needed from the product owner

1. Own signed-in deck per learner (plus a projected copy)? (Recommended: yes.)
2. Prefill Sprint 2 from the Opening card (name, task, expected)? (Recommended: yes, editable.)
3. Pair builder and tester by ID so the log reaches the builder's 2B slides? (Recommended: yes, it is the one real gap.)
4. How many learner and facilitator IDs for the real day (the trial seeds 50 and 10)?
5. Retention: how long are forms kept, and who receives the export?
6. Commercial workshop or not (Vercel plan)?
7. Table numbers in the console (convention and nomination): now or later?

## 8. Follow-up from the product owner (17 Dec 2026)

- **Badge label (`01_Deck/build/signal.js`, `#sg-badge`).** Show the learner's code and name, e.g. "colab001 · Anna". The name comes from the Opening card (`colab-day2::opening-card`, field `nm`). If no name is set, show the code only, as today. Keep the badge clear of the Sprint 3 convention clock (top right), which it already overlaps by about 14px.
- **Badge click.** The deck is adding a read-only "My card" pop-up (component `04_Design_Kit/components/mycard.html`, hook `window.openMyCard()`). When the badge is live, clicking it should call `window.openMyCard()` if that exists, instead of the ID dialog (in trial mode the click currently does nothing).
- **Mission card fields change.** The Sprint 2 mission card gains `scope` ("Out of scope", prefilled from the Opening card field `c`) and the Opening card gains `who` ("Who is it for?"). Add both to the form sync and the facilitator export.

## 9. Live "Bring everyone here" and instant stickers (18 Dec 2026)

The owner approved moving the lead's slide jump and the stickers from polling to Supabase Realtime. Full plan: `03_Backend_Handoff/PLAN_realtime_jump_and_stickers.md`.
