> UPDATE: learner IDs are now `colab001` to `colab999` (not T3-B) and there is no table or name field. The facilitator console is built
> (`facilitator.html`) and the deck now also syncs form data. Read `Backend_facilitator_rules.md` first; where the two files disagree, that one wins.

# Prompt for the backend AI: "virtual sticker" signal for the CoLab Day 2 deck

Copy everything below the line into the other AI. It asks for a PLAN first, not code.

---

## Your task

Produce an implementation plan (not code yet) for a small backend plus a facilitator console that lets a facilitator
give a learner a virtual sticker (Green, Yellow or Red), and makes that sticker appear, blinking, in the top-right
corner of that learner's own copy of the workshop deck. The frontend of the deck is built by someone else (me, in
another tool). You own the backend, the data, the auth and the facilitator console. Keep to the contract in section 5
so the two sides fit together. If you want to change the contract, say so in the plan and give the reason.

## 1. Context

- The deck is ONE self-contained HTML file, `CoLab_Day2_Deck.html` (about 320 KB, 53 slides, no external requests
  today). It is a wrapper page with five iframes (Opening, Sprint 1, Sprint 2, Sprint 3, Present).
- Learners open the same deck on their OWN laptops and work in it (a mission card and a log, saved in the browser
  with `localStorage`). The facilitator also presents the deck on a TV.
- About 16 to 24 learners, 4 to 6 tables, 2 to 4 facilitators, one 8-hour workshop day. Wi-Fi at the venue may be
  weak, so the deck must keep working with no network. Nothing here may be required for the deck to run.
- Today the sticker is a physical sticker: at the Sprint 1 check-in (10:55 to 11:15) a facilitator checks a
  learner's agent against their card ("It works when...") and places a sticker:
  - Green: passes twice, no fixes between.
  - Yellow: runs, but the output is flawed.
  - Red: cannot complete.
- New behaviour: the check-in becomes one window ending at 11:15. A learner who has been checked and has a sticker
  is on break until 11:15. The virtual sticker is the signal: the facilitator taps it, the learner's screen shows it.
- There is already a facilitator database and login in a separate thread. Reuse that identity and database if you
  can; tell me what you need from it. If it does not exist yet, propose the smallest thing that works.
- The existing deployment is a static site (Vercel). You may use serverless functions plus a small hosted
  database, or propose something simpler. Say what you recommend and why.

## 2. Who sees what

| Person | Has | Sees |
|---|---|---|
| Learner | a learner ID (see 3) | their own sticker as a badge, top right of the deck on their laptop |
| Facilitator | their own login and facilitator ID | a console listing all learners, grouped by table, with each one's sticker, who is not yet checked, and buttons to set or clear a sticker |
| Presenter TV | the deck with no learner ID | no badge at all (the TV must never show a learner's sticker) |

Facilitators and learners are different identities with different screens. A learner can only read their own
status. Only a signed-in facilitator can write a sticker.

## 3. IDs

- Learner ID: a short code that the facilitator can read out or print, for example `T3-B` (table 3, seat B), plus an
  optional display name. The learner types it once on their laptop; the deck remembers it in `localStorage`.
- The IDs, tables and names are created by the facilitator before the day (CSV import or a simple form). Propose
  how. Unknown IDs must be refused with a clear message.
- One ID = one person's laptop. If two laptops use the same ID, both simply show the same status (no conflict).
- Sticker belongs to a checkpoint. The first checkpoint is `s1` (the Sprint 1 check-in). Design it so later
  checkpoints (for example `s2`, `s3`) can reuse the same mechanism with no change to the API shape.

## 4. Behaviour

Facilitator console:
- Signs in. Sees a live list of all learners by table: name, ID, current sticker (Green, Yellow, Red, or none), time
  it was set, and who set it.
- Taps a learner and picks Green, Yellow, Red, or Clear. Changing a sticker later is allowed (for example Yellow to
  Green after a fix). Last write wins.
- Sees a count such as "14 of 20 checked" and can filter to "not checked yet".
- Works on a phone or tablet held while walking the room, and on a laptop.
- Optional: set several learners at once (whole table).

Learner badge (the frontend builds it; you provide the data):
- States: not joined, joined and waiting, Green, Yellow, Red, cannot reach the server.
- When a sticker arrives it pulses for about 10 seconds, then stays steady. The badge shows a label and a shape
  as well as the colour, so it is not colour-only.
- Updates within about 5 seconds of the facilitator tapping.
- If the network drops, the badge shows "offline" and the deck keeps working. When the network returns it catches up.

## 5. Contract the frontend will use (proposed, change only with a reason)

Config the deck reads at the top of the file: `window.COLAB_SIGNAL = { api: "https://.../api", poll: 5000 }`.
If `api` is empty, the deck shows no badge and makes no requests.

Learner side (no login, read-only, scoped to one ID):

```
POST {api}/join        body {"id":"T3-B"}
  200 {"id":"T3-B","name":"Mai","table":3}
  404 {"error":"unknown_id"}

GET  {api}/status?id=T3-B&since=<etag or timestamp, optional>
  200 {"id":"T3-B","stickers":{"s1":{"color":"green","at":"2026-12-09T10:58:12Z"}},"serverTime":"..."}
  304 when nothing changed since `since`
  color is one of "green" | "yellow" | "red"; a cleared sticker is simply absent
```

Facilitator side (needs sign-in; the console is yours to build):

```
POST {api}/sticker     body {"id":"T3-B","checkpoint":"s1","color":"green"|"yellow"|"red"|null}
GET  {api}/roster      all learners with current stickers
```

Requirements on the API:
- CORS must allow the deck's origin. The deck may run from `https://...`, and also from `file://` (origin `null`)
  on a facilitator's laptop. Tell me what you allow and how that stays safe for read-only learner calls.
- JSON only, small payloads, no cookies needed for learner calls.
- Rate limit the learner endpoints; they are polled every 5 seconds by about 25 laptops.
- Use an ETag or a `since` value so a poll with no change is cheap.
- Prefer plain polling. Only propose SSE or WebSocket if you can show it is worth the extra risk on weak Wi-Fi.

## 6. Data

- `learners(id, name, table, active)`
- `stickers(learner_id, checkpoint, color, set_by, set_at)` with the latest row per (learner, checkpoint) current.
  Keep the history of changes (who, when) for after the workshop.
- `facilitators` as already defined in the separate facilitator thread, or the smallest alternative.
- Plan a way to export stickers as CSV after the day, and to delete or anonymise learner names afterwards.

## 7. Security and privacy

- Learners hold only an ID; treat IDs as guessable. A learner calling `status` for someone else's ID would see only
  a colour, but say how you limit that (for example a per-learner secret in the join response).
- Facilitator writes need real authentication and must reject learner calls.
- Store as little personal data as possible (first name or alias is enough). No analytics, no third-party scripts.
- Log facilitator writes (who, when, what).

## 8. What I need back from you

1. A short plan: chosen stack and hosting, data model, auth for facilitators, how learner IDs are issued, and the
   final API contract with JSON examples.
2. The facilitator console: a screen-by-screen description (roster, tap to set sticker, unchecked filter, phone
   layout), and who builds it (you or me against your API).
3. Failure cases and what the learner and facilitator see for each: no network, wrong ID, two facilitators setting
   different stickers at once, server down at 10:55.
4. A test plan I can run in the room: a mock facilitator, 20 simulated learners, a 5-minute dry run.
5. Anything in this prompt that is risky or unclear. Ask before assuming.

Do not write the code yet. Do not change the deck file; its frontend work is mine.

## 9. Assumptions I made (tell me if any is wrong)

- One sticker per person, not per table.
- The sticker is only for the Sprint 1 check-in today, but the checkpoint field allows more later.
- The deck must work offline; the badge is an extra.
- The facilitator console is a separate page, not part of the deck file.

---

## 10. Frontend status (already built; this is what your API plugs into)

- Files: `01_Deck/build/signal.js` and `signal.css` are injected into `CoLab_Day2_Deck.html` by `build_deck.py`.
- API address: set the environment variable when building, for example `COLAB_API=https://your-app.vercel.app/api python build_deck.py`,
  or edit the line `window.COLAB_SIGNAL={api:"",poll:5000};` in the built file. With `api` empty (the default) the sticker feature does nothing.
- Learner links: `CoLab_Day2_Deck.html?id=T3-B` joins automatically; `?join` asks for the ID. The ID is remembered in `localStorage`
  (key `colab-day2::learner`). The presenter TV opens the plain link, so it never shows a badge.
- Calls made: `POST {api}/join` with `{"id":"T3-B"}` and `GET {api}/status?id=T3-B[&since=..][&token=..]` every 5 seconds
  (paused when the tab is hidden). If the join response includes `token`, it is stored and sent as `token` on every status call.
  A 304 means no change. Two failed polls in a row show "offline".
- Badge: top right. The checkpoint `s1` shows "Break until 11:15"; other checkpoints show the colour only until added in `CP` in `signal.js`.
- Test without a backend: add `?mock=1` to the link. It shows a fake facilitator panel at the bottom left.
- Not built by me: the facilitator console, auth, database, learner ID issuing, and the CORS setup.
