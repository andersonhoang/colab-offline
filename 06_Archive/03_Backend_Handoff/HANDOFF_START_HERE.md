# Handoff: CoLab Day 2 deck, facilitator console, sticker signal

**Start here.** This file says what changed, what exists, what is left (backend and deployment), and what to read next.
Written for the next AI. The product owner decides; anything marked *suggestion* is open to change.

## 1. Read in this order

1. This file.
2. `03_Backend_Handoff/Backend_facilitator_rules.md`: the fixed rules and the exact calls both pages already make. **Do not break these shapes.**
3. `03_Backend_Handoff/Backend_implementation_plan_SUGGESTION.md`: one suggested way to build it (marked as a suggestion).
4. `03_Backend_Handoff/Backend_prompt_sticker_signal.md`: the earlier brief. Still right on polling, CORS, badge behaviour. Its ID format is superseded by file 2.
5. `05_Reference/Slide_review_log.md`: the running log of every decision, newest at the bottom (background only).

## 2. What exists

| File | Role |
|---|---|
| `CoLab_Day2_Deck.html` | **Deliverable.** The learner deck: 52 slides in one self-contained file, no external requests. Rename to `index.html` for root hosting. Serve over https so the saved form is shared across sections (over `file://` each section falls back to memory). |
| `facilitator.html` | **Deliverable.** The facilitator console: login, list with count boxes (All joined, Red, Yellow, Green, Not checked), learner page with all their forms, sticker buttons, (i) help. Phone and laptop. Runs on sample data when its API address is empty. |
| `Opening_part_review.html`, `Sprint1_…`, `Sprint2_…`, `Sprint3_…`, `Present_…` | **Sources of the deck.** Edit these, never the built deck. |
| `01_Deck/build/build_deck.py` | Builds the deck from the five sources (adds navigation between sections, the sticker feature, the API address). Paths are relative to the script, so it runs from any location. |
| `01_Deck/build/signal.js`, `signal.css` | The learner-side sticker badge, join box and form sync. Injected into the deck by `build_deck.py`. |
| `design-kit/pixel-people.js` | Pixel characters used by the swap and awards slides. |

Leave alone (older material, not part of this job): `ongoing day 2.html`, `CoLab_Day2_v11.html`, `FINAL/`, `mission-card/`, `sprint-1/`, `PLAN.md`.

## 3. What changed (summary)

- Five reviewed sections merged into one deck with one counter and navigation across sections.
- Sprint 1: method slide dropped, loop is Build, Test, Fix, check-in slide is one window ending 11:15 ("Break until 11:15"), clock 70 min.
- Sprint 3: swap scenes A and B kept (facilitators run the swap), scene C dropped. Present: group clock 15, nomination 3, awards podium with confetti (placeholder).
- All forms: boxes scroll, drag taller (to 9 lines) and have an expand button that opens a large editor.
- Every top-left label reads `Section · Part`; the timeline rail names its stations on every slide; the last station is "Present".
- Sticker signal: `signal.js` adds a badge at the top right of a learner's deck, join by `?id=colab017` or `?join`, and sends the learner's saved forms to the server (`POST /sync`) when they change. Off unless an API address is set; `?mock=1` previews it with no server.
- Facilitator console built (`facilitator.html`). Learner IDs `colab001` to `colab999`, facilitators `facil001` to `facil099`, access code `0000` (server-side check).

## 4. What is left (backend and deployment)

1. **Backend:** the calls in `Backend_facilitator_rules.md`: `/join`, `/status`, `/sync` (learners) and `/facil/login`, `/facil/roster`, `/facil/learner`, `/facil/sticker` (facilitators).
2. **Seed** 999 learner IDs and 99 facilitator IDs; keep the access code as a server secret.
3. **Put the API address** in two places: `window.COLAB_FACIL={api:""}` in `facilitator.html`, and rebuild the deck with `COLAB_API=https://... python "01_Deck/build/build_deck.py"` (or edit `window.COLAB_SIGNAL={api:"",poll:5000}` in the built file).
4. **Deploy** the two HTML files to static hosting. Hand learners a link such as `…/index.html?id=colab017` (a QR code per learner works well).
5. **Dry run** with the test plan in the suggestion file, including a phone, a weak connection and about 25 simulated learners.

## 5. Can the backend live inside the HTML/JS?

Not by itself. Each learner's browser is separate, so shared state (stickers, forms) needs one shared store, and the access code cannot sit in a file anyone can read. What *is* possible, and is the closest thing to "no server code":

- **Suggestion A (lightest):** use Supabase as the only backend. Put the logic in Postgres functions (callable from the page with the public key, with the access-code check and token inside the function) and keep the data in tables. Vercel, or any static host, then serves only the two HTML files and runs **no functions at all**. The frontends need one small adapter to call those functions instead of `/api/...`; the request and response shapes stay the same.
- **Suggestion B:** Vercel serverless functions plus a small store. More moving parts and every poll is a function call (see below).
- Plain Supabase tables opened directly to learners (no functions) is **not** recommended: it would expose every learner's forms and the facilitator login.

## 6. Free-tier worry: will live updates burn it?

Current frontend behaviour, for 25 learners and 3 facilitators over an 8-hour day:

| Source | Rate | Per day |
|---|---|---|
| Learner sticker poll (`/status`) | every 5 s each, paused when the tab is hidden | about 144,000 requests |
| Facilitator roster poll | every 5 s each | about 17,000 |
| Form sync (`/sync`) | only when content changed, checked every 4 s | a few thousand |

- That is roughly 160,000 to 200,000 requests in a workshop day, about 20% of Vercel Hobby's published 1,000,000 function invocations per month if every poll were a function call. A few workshop days, plus laptops left open, could reach it. Suggestion A avoids this because static files are not function invocations.
- I found no per-request cap on Supabase's free plan. The limits listed there were 5 GB egress, 500 MB database, and for Realtime 200 concurrent connections and 2 million messages per month. These polls are small (well under 1 KB), so about 150,000 a day is roughly 150 MB of egress. **Check the live pricing pages before relying on these numbers** (sources below).
- Free Supabase projects pause after a week of inactivity: open the project the day before the workshop.
- Vercel Hobby is for non-commercial use. If this workshop is commercial, a free Hobby plan may not be allowed.

**Ways to cut the load (suggestions, in order of value):**
1. Slow the learner poll to about 30 s except while the check-in slide is on screen, and stop it outside workshop hours. (Frontend change, mine to do; the knob already exists as `poll` in `COLAB_SIGNAL`.)
2. Debounce form sync: send about 3 s after the last keystroke and at most every 15 s. (Frontend change, mine to do.)
3. Slow the console to 10 to 15 s when nobody has tapped for two minutes. (Frontend change, mine to do.)
4. Make `/status` return 304 with an empty body when nothing changed (already in the contract).
5. Only if polling still hurts: Supabase Realtime (about 30 connections, a handful of messages per sticker). It needs the Supabase client library embedded in the deck, since the deck may not load scripts from a CDN, so treat it as a second phase.

## 7. Not verified yet

- No server has been tested: only the deck and console against sample data in one browser.
- Clipboard Copy buttons, a real projector or TV, opening the deck as a local file, printing across sections, and long-run idle animation were not tested.
- The facilitator console was not tested on a real phone.

## 8. Questions for the product owner (before building)

- Is this workshop commercial (Vercel Hobby terms)?
- How long should learner forms be kept after the day, and should they be exported first?
- Are the learner links handed out as QR codes, a short link, or typed IDs?

Sources checked for limits: [Supabase pricing](https://supabase.com/pricing), [Supabase Realtime limits](https://supabase.com/docs/guides/realtime/limits), [Vercel Hobby plan](https://vercel.com/docs/plans/hobby), [Vercel fair use guidelines](https://vercel.com/docs/limits/fair-use-guidelines).
