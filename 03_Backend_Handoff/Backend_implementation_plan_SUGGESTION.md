# Implementation plan for the facilitator console and sticker signal

> **SUGGESTION, NOT A CONCRETE PLAN.** This is one reasonable way to build it, written by the frontend side. The backend AI
> knows the hosting, the stack and the limits better. Change, reorder or drop anything here, and tell the product owner what
> you changed and why. Only the **rules** in `Backend_facilitator_rules.md` and the **request and response shapes** the two
> frontends already use are fixed; everything else below is open.

## 1. What already exists (frontend, done)

| File | What it does |
|---|---|
| `CoLab_Day2_Deck.html` | Learner deck. When a learner joins with an ID it polls for their sticker, shows a badge top right, and sends their saved forms to the server when they change. Does nothing if no API address is set. |
| `facilitator.html` | Facilitator console: login, list with count boxes and filters, learner page with all forms and sticker buttons, (i) help. Runs on sample data if no API address is set. |
| `03_Backend_Handoff/Backend_facilitator_rules.md` | The rules and the exact calls both frontends use. **Read this first.** |
| `06_Archive/03_Backend_Handoff/Backend_prompt_sticker_signal.md` (archived) | Earlier brief. Still right about polling, CORS and the badge; its ID format is superseded. |

Not built: the server, the database, the login check, seeding, deployment.

## 2. Suggested architecture (open to change)

- Host as serverless functions in the same Vercel project that serves the two HTML files (for example `/api/...`).
- Store data in a small managed database from the Vercel Marketplace: a key-value store (for example Redis) is the simplest
  fit, or Postgres if you prefer rows. About 1,000 learners, a few hundred writes per minute at peak, so scale is not a concern.
- Plain polling, no WebSockets. The deck polls every 5 seconds and the console every 5 seconds.
- No third-party scripts, no analytics, no cookies for learners.

## 3. Suggested data model

- `learner:{id}`: `{joined, lastSeen, lastTyped, forms, token?}` for `colab001` to `colab999`, seeded up front.
- `sticker:{id}:{checkpoint}`: `{color, at, by}`, last write wins. Keep a short history list for later review (who, when, what).
- `facilitator:{id}`: `facil001` to `facil099`, seeded. One shared access code (`0000`) for now, held as a server-side secret,
  not in code or client files. Allow changing it without a redeploy.
- Sessions: a random token per login, stored with an expiry (for example 12 hours).

## 4. Suggested steps

1. **Skeleton and CORS.** Create the project, one health endpoint, and the CORS rules from the rules file
   (`null` origin allowed for learner calls only).
2. **Seed.** Create the 999 learner ids and 99 facilitator ids.
3. **Learner calls.** `/join`, `/status` (with `since` and 304), `/sync`. Set `lastSeen` on any learner call and `lastTyped` only
   when `forms` changed.
4. **Facilitator login and session.** `/facil/login`, rate limit failures (429), token check on every `/facil/*` call.
5. **Facilitator reads.** `/facil/roster` (joined learners only) and `/facil/learner`.
6. **Sticker write.** `/facil/sticker`, including `null` to clear, with `by` taken from the token, not the request body.
7. **Wire the frontends.** Put the base URL in the two config lines. Rebuild the deck with `COLAB_API=... python "01_Deck/build/build_deck.py"`.
8. **Dry run.** See section 6.
9. **Operate.** Decide how long data is kept after the workshop, add a CSV export of stickers and forms if wanted,
   and a way to wipe everything.

Steps 3 to 6 can be done in either order; the frontends only need the shapes in the rules file.

## 5. Things worth deciding (suggestions in brackets)

- Key-value or Postgres? (Key-value, unless you want SQL for the export.)
- Should `/status` need the optional token, so one learner cannot read another's colour? (Yes if it is cheap; the colour is low risk.)
- Should a facilitator sticker overwrite another facilitator's sticker silently? (Yes, last write wins, shown as `by`.)
- Keep form history or only the latest? (Latest only, to keep it simple.)
- Retention after the day? (Delete or anonymise within a few days; export first.)

## 6. Suggested test plan

- With the real URL set: open the console on a laptop and a phone, sign in with a `facil` id and `0000`, wrong code gives an error.
- Open the deck with `?id=colab001` on another laptop, type in the Sprint 2 card, and see it on the learner page within about 5 seconds.
- Give Red, then Green, then clear: the badge on the deck follows within about 5 seconds each time.
- Two facilitators change the same learner at once: last write wins and nothing breaks.
- Turn off the network on the learner laptop: the deck keeps working, the badge shows offline, and it catches up when the network returns.
- Simulate about 25 learners polling and 3 facilitators for 5 minutes: no errors, roster stays fast.
- Try a wrong or missing token on every `/facil/*` call: all return 401.

## 7. Risks to watch

- Anyone can read the HTML, so the access code must live only on the server.
- Learner ids are guessable. Decide how much that matters (see the token question above).
- Weak venue Wi-Fi: keep responses small and the 304 path cheap.
- The deck opened as a local file has no shared storage between sections; the sticker still works, form sync may miss data.

## 8. Definition of done (suggested)

- Both config lines point to the live API and the deck is rebuilt.
- The test plan in section 6 passes.
- The product owner has the base URL, the facilitator login rules in one paragraph, and a note on retention.
