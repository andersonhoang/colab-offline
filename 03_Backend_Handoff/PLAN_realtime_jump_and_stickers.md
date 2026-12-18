# Plan: host mode, live "Bring everyone here" and instant stickers (Supabase Realtime)

Written 18 Dec 2026 by Planner - Reviewer for the AI that maintains the CoLab Day 2 deployment.
Read it together with `DEPLOY_PLAN_vercel_supabase.md` (sections 0–9) and your own `CURRENT_STATE_START_HERE.md`.

## 0. Release order (incremental; the owner approved this order on 18 Dec 2026)

Ship one release at a time. Don't start the next until the owner has accepted the previous one.

```
R0  Lock in what's live ──► R1  Host role ──► R2  Realtime stickers ──► R3  Bring everyone here ──► R4  Auto follow
                                   │                                          ▲
                                   └── Slide Editor builds the grid view ─────┘ (ships in the R3 deck rebuild)
```

Every release follows the same loop:

```
build ──► tests ──► owner OK ──► deploy ──► live check ──► owner commits + pushes
  ▲                                              │
  └───────────── fix if anything fails ◄─────────┘
```

| Release | Scope | Gate to pass before the next |
|---|---|---|
| **R0 Lock in what's live** | Finish verifying the 18 Dec release: authenticated round trip (Opening → mission prefill → edit → save → reload/second device → facilitator view → export) and the dry run in `Backend_implementation_plan_SUGGESTION.md` §6. No new features. | Owner accepts; owner commits and pushes the 18 Dec work. |
| **R1 Host role** | Section 5 below: a facilitator ID opens the deck in host mode; lead-capable IDs marked; host excluded from roster/export; colab001 goes back to being a learner. No Realtime yet. | Host mode verified on the live site; learners unaffected. |
| **R2 Realtime stickers** | Sections 3 and 4, stickers only: live connection, read-only tables, ping → `/status`, 5 s fallback, 60 s safety poll. | Sticker shows in < 1 s; security tests (section 6, test 3) pass; fallback tested. |
| **R3 Bring everyone here** | The host button, clicker key, console button, learner jump and Go pill. The deck rebuild for R3 also brings in the Slide Editor's grid view. | Room test with 2+ laptops; jump < 1 s; Go pill works while typing. |
| **R4 Auto follow** | The host's Auto switch (debounced, off by default). | Owner tries it in a rehearsal. |

Each release keeps its own rollback point (the previous Vercel deployment and the previous commit).

## 1. Why

On the day, the lead facilitator (e.g. colab001) teaches from the big screen. Each learner (colab002…) has their own deck on their own laptop. Today learners must press Next to keep up, and stickers arrive 5–30 seconds late, because the learner's deck asks the server on a timer (polling: `/status` every 30 s, 5 s on check-in slides).

We want two features, both pushed live instead of polled:

1. **Bring everyone here.** The lead sends their current slide and step; every learner deck jumps there in under a second.
2. **Instant stickers.** A sticker set in the facilitator console shows on that learner's badge in under a second.

## 2. What the learner and the lead see

### The lead (a facilitator ID marked as lead)
- On the lead's deck, next to the badge: a **"Bring everyone here"** button, plus a keyboard shortcut that works from a presenter clicker (propose one; it must not clash with the deck's keys).
- An **Auto** switch next to it. When on, every slide or step change the lead makes is sent automatically (follow mode for talk parts). Off by default; the lead turns it off for work time.
- The same "Bring everyone here" button in the facilitator console (`facilitator.html`), sending the lead's last known position.
- A short confirmation after sending ("Sent to 47 learners" if a count is cheap to get, otherwise "Sent").

### The learner
- **Not typing:** the deck jumps straight to the lead's slide and step.
- **Typing** (focus in a text box, or a keystroke in the last ~10 s): no jump. Show a pill: "Facilitator is on 34 · Tester log — Go". The number is the deck-wide slide number; the name comes from the stepper labels (`<script id="stepper-map">`). Tapping Go jumps there. A newer jump replaces the pill's target. The pill goes away when tapped, when the learner reaches that slide themselves, or after ~10 s with no typing, when it jumps automatically. Saved text is never lost (forms save on input).
- Between jumps the learner moves freely; nothing pulls them along unless Auto is on.
- **Stickers:** the badge updates within a second of the facilitator setting a sticker (today's pulse animation stays).

## 3. Architecture (Way B: push)

Today every learner request goes through the Vercel proxy `app/api/colab.js` to the security-definer RPC `public.colab_trial_call`; the browser never talks to Supabase directly. Vercel functions can't hold a live connection, so Realtime has to connect the browser straight to Supabase. Keep everything else behind the proxy.

### Recommended design (verify against current Supabase docs before building)
- **One small table, readable by everyone, writable by no one from the browser**, e.g. `colab_live` (or two tables if cleaner):
  - a **room row** per workshop: `room_key` (random, unguessable, 128-bit+), `seq` (bigint), `slide`, `step`, `label`, `sent_at`, `auto` (bool).
  - a **ping row** per learner: `live_key` (random, unguessable, issued at login), `seq` (bigint), `changed_at`. **No sticker colour, name or ID in this row.** A ping only says "something changed for you".
- **RLS:** `anon` may `SELECT` only. No `INSERT/UPDATE/DELETE` for `anon`/`authenticated`. All writes go through security-definer functions called by the proxy, which checks the facilitator or lead token, as today.
- **Learner deck subscribes** with Supabase Realtime (Postgres Changes) to:
  - the room row (filter `room_key=eq.<key>`): the payload carries the jump itself (slide, step, label, seq). That data is not sensitive.
  - its own ping row (filter `live_key=eq.<key>`): on a ping, the deck calls the existing `/status` through the proxy to fetch the sticker. The sticker data never leaves the proxy path.
- **Where the keys come from:** the deck render (`lib/deck.js`) or `/status` returns `room_key` and the learner's `live_key`, plus the Supabase URL and the publishable key (the publishable key is designed to be public; never send the secret/service key).
- **Sending a jump:** new proxy route, e.g. `POST /live/jump` (lead token only) → RPC updates the room row and bumps `seq`. **Setting a sticker:** the existing `facil/sticker` RPC also bumps that learner's ping row `seq`.
- **Learners cannot send.** Anyone at the venue who reads the page source can listen, but can't write: no "jump everyone to slide 1" from a learner laptop. Test this explicitly (section 6).
- If you find a better-fitting option (e.g. Broadcast with private channels and Realtime Authorization), you may propose it, but it must keep these properties: browser listens only, writes only via the proxy with a checked token, no learner data readable by other learners.

### Client library
- The deployed app may not load from a CDN in the deck (the deck is built to work offline and must not pull third-party scripts at runtime). Vendor `@supabase/realtime-js` (or `supabase-js`) into the app and serve it from our own domain, or speak the Realtime websocket protocol directly if that is smaller. Pin the version.
- Check the Content-Security-Policy: allow `connect-src` to the Supabase project's `wss://` and `https://` origin only.

### Fallbacks
- If the Realtime connection is down: show nothing to the learner, reconnect with backoff, and meanwhile poll `/status` every 5 s (this `/status` must also return the latest room `seq/slide/step` so jumps still arrive).
- While Realtime is connected: keep a slow safety poll of `/status` every 60 s (stickers and room position), down from today's 30 s.
- Offline section files and the `?mock=1` mode must keep working with no network.

## 4. Deck integration (signal.js, built into the deck)

- All learner-side code goes in `01_Deck/build/signal.js`. After changing it, rebuild with `python 01_Deck/build/build_deck.py`, then the app copy with `build-app.py`. That is the only deck rebuild allowed; never hand-edit `01_Deck/CoLab_Day2_Deck.html`, `01_Deck/sections/*`, or `04_Design_Kit/*`.
- The built deck already has the hooks you need (`01_Deck/build/build_deck.py`, `common()`): sections report their position with `postMessage({t:'pos', s, st})`, and the parent can move with `postMessage({t:'goto', n, st})`. Global slide numbers use the section offsets (`window.__off`, `__tot`). Use these; don't add a second navigation path.
- Typing detection: listen in the visible section iframe for `focusin` on `input, textarea, [contenteditable]` and for `keydown` inside them.
- The lead's position for Auto comes from the same `{t:'pos'}` messages; send at most one jump per 300 ms (debounce) so fast clicking doesn't flood.
- A jump older than the learner's last applied `seq` is ignored. A learner who opens the deck late gets the current room position on connect but is **not** auto-jumped on load (show the Go pill instead), so reloading doesn't yank them.
- Keep clear of existing top-right items: badge (y 12–46), My card icon (x 1228–1264, y 64–100 at 1280x720), Sprint 3 clock. Put the Go pill bottom-centre above the footer, or propose a spot; it must not cover the counter (bottom right) or the footer text.
- Badge click must keep opening the My card pop-up (`{type:"mycard-open"}` to the visible iframe), as in the previous prompt.

## 5. Host mode and who is the lead (release R1)

Today the owner presents from `colab001`, a learner ID. That puts the host in the roster and export, lets stickers land on the big screen, uses up a learner seat, and gives no safe place for the room-wide jump. Fix it with a role, not a third app:

| Role | Signs in with | Uses |
|---|---|---|
| Learner | colab002… | Deck |
| Host / presenter | Facilitator ID | Same deck, host mode |
| Facilitator | Facilitator ID | Console (roster, stickers, export) |

- **Sign-in:** a facilitator ID signing in on the learner entry page opens the deck in host mode (or add a separate host entry; propose which).
- **In host mode:** no sticker badge (show a plain "Host" label instead), no learner form sync, and the host never appears in the roster or export. Demo answers typed on the host's deck stay in that browser only.
- **Deck flag:** expose the role to the deck so deck-side host tools can show themselves, e.g. `window.colabRole = 'host'` (or a `host` class on `<html>`) in the parent page and in every section iframe. The Slide Editor's grid view reads this flag; document the exact name you choose in `CURRENT_STATE_START_HERE.md`.
- **Lead-capable IDs:** mark them in the database (a `lead` flag on facilitator IDs is enough). Only those tokens can call `/live/jump` (R3). The host's deck shows "Bring everyone here" and the Auto switch only when its token is lead-capable. A facilitator who isn't a lead can watch the console but can't move the room.
- **colab001:** after R1, the owner stops presenting from it; it is an ordinary learner seat again (any reset of its data needs the owner's approval).
- **One room per workshop.** If two leads send, the newest `seq` wins; show the sending lead's code in the console.

## 6. Tests (must pass before asking to deploy)

1. Two browsers, lead + learner: jump arrives in < 1 s (log the timing); Auto follows every step; Go pill appears while typing and jumps on tap and after ~10 s idle.
2. Sticker set in the console shows on the learner badge in < 1 s.
3. Security: with only the publishable key and the page source, a learner **cannot** insert/update the room or ping rows, cannot read any sticker, form, name or other learner's data, and cannot subscribe to another learner's ping without their `live_key`. Show the exact attempts and results.
4. Network drop: kill Wi-Fi on the learner for 30 s → falls back to 5 s polling, reconnects, applies the latest jump once.
5. 50 simulated learners subscribed at once: all receive a jump; note peak connections and message counts.
6. Offline section files and `?mock=1` unchanged.
7. Update `tests/signal.test.js`, `carryover.test.js`, `backend.test.js` for the new routes and client logic.

## 7. Cost (50 learners, 8-hour day; check current pricing before relying on it)

| Item | Today (polling) | After (Realtime) |
|---|---|---|
| Vercel requests per day | ~48,000 (30 s polls) | under ~20,000 (60 s safety poll + forms sync + sends) |
| Supabase Realtime connections | 0 | ~50 peak (free plan: 200) |
| Supabase Realtime messages | 0 | ~15,000/day with Auto on all day (each change × 50 listeners; free plan: 2M/month) |
| Supabase database requests | included | included (unlimited on all plans) |

Vercel Hobby includes 1M function invocations/month and is non-commercial; Pro is $20/month with invocations from about $0.60 per million. Supabase free: 200 peak Realtime connections, 2M messages/month, 100 messages/second.

## 8. Rules

- Don't make backup copies; everything is committed, roll back with git.
- Ask the product owner before any change to the live Supabase database (tables, RLS, functions, Realtime publication settings, data) and before any Vercel deploy or environment change. Show the exact SQL and commands first.
- No keys or secrets in the repo; `.env.example` holds placeholders only. Only the publishable key may reach the browser.
- Don't commit or push; the owner does that.
- If anything is unclear (lead IDs, room per workshop, venue network limits, Realtime option), stop and ask before guessing.

## 9. Report back

Files changed; the SQL you propose (not yet applied) and why; test results with timings and the security attempts; what needs the owner's approval; anything you weren't sure about.
