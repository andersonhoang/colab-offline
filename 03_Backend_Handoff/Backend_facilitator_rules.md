# Backend rules for the CoLab facilitator console and sticker signal

For the backend AI. This replaces the ID format and the table/name fields in `Backend_prompt_sticker_signal.md` (archived in `06_Archive/03_Backend_Handoff/`)
(that file is still right about the sticker badge, polling and CORS). Both frontends are built:

- `facilitator.html`: the facilitator console. One file. Config line near the top: `window.COLAB_FACIL={api:""};`
  With `api` empty it runs in preview mode with sample learners. Set `api` to the server address to go live.
- `CoLab_Day2_Deck.html`: the learner deck. Built with `COLAB_API=https://your-app/api python "01_Deck/build/build_deck.py"`,
  or edit the line `window.COLAB_SIGNAL={api:"",poll:5000};` in the built file.

## Rules (decided by the product owner)

1. **Learner IDs:** `colab001` to `colab999`, lowercase, all preset (999 rows exist from the start). No names, no tables.
   A learner is "joined" once they have called `/join` with a valid ID. The console lists joined learners only.
2. **Facilitator IDs:** `facil001` to `facil099`, preset.
3. **Facilitator login:** ID plus the access code `0000`, the same code for everyone, for now. The check MUST happen on the
   server. Never put the code in the HTML or any client file. Rate limit failed logins (the console shows a "Too many tries"
   message for HTTP 429). Return a session token that expires (for example 12 hours).
4. **Stickers:** `green`, `yellow`, `red`, or none. Checkpoint `s1` (the Sprint 1 check-in) is the only one in use, but keep the
   `checkpoint` field so later checkpoints work with no API change. Last write wins. Record who set it and when.
5. **Form sync:** the deck sends each learner's saved forms to the server whenever they change. No notice is shown to learners.
   The facilitator console reads them, read-only.
6. **List filters:** the console shows counts and filters for All joined, Red, Yellow, Green and Not checked (joined with no sticker).
   There is no separate "Needs help" tab. Each row also shows "typed N min ago" (from `lastTyped`) and an online dot (from `lastSeen`).
7. Everything must keep working with no network: the deck only gets a badge when the server answers.

## Learner calls (no login; scoped to one ID)

```
POST {api}/join    {"id":"colab017"}
  200 {"id":"colab017"[,"token":"..."]}        404 {"error":"unknown_id"}
  Marks the learner as joined. A token is optional; if returned the deck sends it back.

GET  {api}/status?id=colab017[&since=<serverTime>][&token=...]
  200 {"stickers":{"s1":{"color":"green","at":"2026-12-09T10:58:12Z"}},"serverTime":"..."}
  304 when nothing changed since `since`
  Every successful call sets lastSeen. Polled every 5 seconds.

POST {api}/sync    {"id":"colab017","token":"...optional","forms":{"opening":{...},"card":{...}}}
  200 {}
  Sent about every 4 seconds, only when the content changed. Store the latest object per learner.
  Set lastTyped to now only when `forms` differs from what is stored.
```

`forms` is exactly what the deck keeps in the browser (do not reshape it):

- `forms.opening`: `{a,b,c,acc,mod,rej,nm,updated}`
- `forms.card` (one object for Sprint 2 and Sprint 3; Sprint 3 edits the same card keys and adds `feat`):
  `{agent,user,task,input,exp,off,nm,`
  `"r1.line","r1.match"("yes"|"part"|"no"),"r1.wrong"(array of "Gaps"|"Facts"|"Boundaries"|"Usefulness"),`
  `"r2.typed","r2.line","r2.match","r2.wrong",opinion,`
  `feat,"x1.line","x1.match","x1.wrong","x2.typed","x2.line","x2.match","x2.wrong",xop,updated}`
- Any key may be missing. Treat unknown keys as data and store them.

## Facilitator calls (header `Authorization: Bearer <token>`; 401 means signed out)

```
POST {api}/facil/login     {"id":"facil007","code":"0000"}
  200 {"token":"...","id":"facil007"}      401 {"error":"bad_login"}      429 too many tries

GET  {api}/facil/roster
  200 {"learners":[{"id":"colab017","lastSeen":"ISO","lastTyped":"ISO|null",
                    "stickers":{"s1":{"color":"red","at":"ISO","by":"facil007"}}}],"serverTime":"ISO"}
  Joined learners only, any order. Polled every 5 seconds.

GET  {api}/facil/learner?id=colab017
  200 {"id":"colab017","lastSeen":"ISO","lastTyped":"ISO|null","stickers":{...},"forms":{"opening":{},"card":{}}}
  404 when the ID has not joined

POST {api}/facil/sticker   {"id":"colab017","checkpoint":"s1","color":"green"|"yellow"|"red"|null}
  200 {"stickers":{...}}   null clears the sticker. 401 when signed out.
```

## CORS and hosting

- Both pages may be served from the same Vercel project (for example `/` for the deck and `/facilitator.html`), or the deck may be
  opened from a local file (origin `null`). Allow the origins you host from, and allow `null` only for the learner calls
  (`/join`, `/status`, `/sync`), never for `/facil/*`.
- Answer `OPTIONS` preflights for `Authorization` and `Content-Type`.
- The console stores the token in `sessionStorage`, so closing the tab signs out.

## What I still need from you

- The base URL to put in both config lines.
- Confirmation that `colab001` to `colab999` and `facil001` to `facil099` are seeded.
- A short note on how you stored `forms` and how long you keep the data after the workshop.
