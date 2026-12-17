# Follow-ups: card data backend and Vercel deploy

> **Superseded on 2026-12-17 by `03_Backend_Handoff/DEPLOY_PLAN_vercel_supabase.md`.** Read that file instead; this note is kept for history.

Parked on 2026-12-17. To be picked up later, possibly by another AI. Do not start until the user asks.

## Why

The Opening card ("Your card": name + 3 sentences) is meant to feed later parts of the day
(an input for Sprint 2/3 or the builder card). Today that does not work:

1. **Nothing reads the Opening card.**
   - Opening saves to browser storage under key `colab-day2::opening-card`.
   - Sprint 2 and Sprint 3 use their own key, `colab-day2::mission-card`.
   - No section reads `opening-card`, so what learners write in the Opening is not reused.

2. **Browser storage only works per device.**
   - The card lives in the learner's own browser (`localStorage`), on a deck opened as a local file.
   - If a learner switches device or browser, or the facilitator wants to see all cards, the data is not there.

## What to build (to be scoped with the user first)

- A small backend that stores each learner's card, keyed by the required **name** field.
- Later sections (Sprint 2 input, Sprint 3 builder card) load the learner's Opening card by name
  and prefill from it.
- Optional: a facilitator view listing all cards for the room.
- Host the deck plus backend on **Vercel**.

## Things to decide before building

- Is a name enough to identify a learner, or is a room/session code needed too?
- What happens to the data after the workshop (retention, deletion)? Cards may contain personal work details.
- Does the deck still need to work offline as a fallback (keep `localStorage` when the backend is unreachable)?
- Who can see the facilitator view, and how is it protected?
- Deploying to Vercel publishes the deck: the user must approve before anything goes live.

## Where things are

- Deck sections: `01_Deck/sections/*_part_review.html`; build with `python 01_Deck/build/build_deck.py`.
- Opening card markup and storage: `01_Deck/sections/Opening_part_review.html` (section `data-role="wb"`, `KEY='colab-day2::opening-card'`).
- Sprint 2/3 card storage: `KEY='colab-day2::mission-card'` in `Sprint2_part_review.html` and `Sprint3_part_review.html`.
- Team rules: `AGENTS.md` ("Team workflow").
