# Handoff: start a new chat here

Paste this to the new AI first: "Read `HANDOFF_NEW_CHAT.md` and `00_START_HERE.md` in this folder, then wait for my instruction."

## What this project is
Day 2 "CoLab BUILD" workshop (09:00-17:00). One offline single-file HTML deck (16:9, 5 sections), a facilitator console, a backend handoff for another AI, and a reusable design kit. The owner decides each step. Plan first and wait for "go" when they say "plan it". Build, verify on screen, then report.

## Where things are
| Path | Use |
|---|---|
| `01_Deck/CoLab_Day2_Deck.html` | Merged deck. **Never edit by hand.** |
| `01_Deck/sections/*_part_review.html` | The five sources (Opening, Sprint1, Sprint2, Sprint3, Present). Edit these. |
| `01_Deck/build/build_deck.py` | `python 01_Deck/build/build_deck.py` rebuilds the deck (adds section navigation and the sticker feature from `signal.css/js`). Paths are relative. Set `COLAB_API=https://...` to wire the backend. |
| `01_Deck/facilitator.html` | Facilitator console (login facilXXX, access code 0000). |
| `02_Plan/` | Detailed timeline, plan, briefs. |
| `03_Backend_Handoff/` | `HANDOFF_START_HERE.md` is the entry for the backend AI. Rules, suggested plan, SQL, `colab-day-2/app`. |
| `04_Design_Kit/` | Blueprint kit (README, DESIGN_RULES, SKILL, starter, components, checker `tools/check_deck.py`) and the zip. |
| `05_Reference/Slide_review_log.md` | Log of every decision, newest at the bottom. Read the last part for context. |
| `AGENTS.md`, `.agents/` | Project rules; brainstorming uses the devil's-advocate skill. |

## Current state (15 Dec 2026)
- Deck sections, timeline, sticker-signal front end, form visibility (scroll, drag, expand), consistent `Section · Part` labels with a station-named rail, and the swap scenes A/B are all done and were checked in the browser.
- Design kit finished (starter, components, examples, optional parts). A fresh AI has not yet been tested against it.
- GitHub: private repo `andersonhoang/colab-offline` (https, `gh` logged in as `andersonhoang`). It holds this folder only; one commit, force-pushed on 15 Dec. Push updates with `git add -A; git commit; git push`.
- The old workspace was deleted on purpose: the 125 MB master .pptx and `FINAL/` (film, workshop room, team briefing, dated 27 Nov) are gone. The old `Colab Offline` folder shell may remain empty; delete it.

## Conventions to keep
- Stage is 64em x 36em, scaled with `container-type:inline-size`. Slides use `.slide`, click reveals `.f[data-s]` with `data-steps`, `data-station` for the rail.
- Label format is `Section · Part`, no times in labels.
- Sticker/console contract: `/join`, `/status`, `/sync`, `/facil/*`; learner IDs colab001-999, facilitators facil001-099, code 0000. Do not change these shapes without telling the backend AI.
- Offline only: no CDN. Respect reduced motion. Keep text readable (no small print).
- Never publish, email or share source material without the owner's say-so.

## Open items (none started)
1. Load-reduction on the front end (slower learner poll, debounced sync, slower idle console) to protect Supabase/Vercel free tiers. Owner has not answered.
2. "Add extra boxes" in forms was postponed; the visibility improvement covers it for now.
3. Backend and deploy (Vercel) belong to the other AI; see `03_Backend_Handoff/HANDOFF_START_HERE.md`.
4. Not verified: server/CORS, `file://`, projector/TV, facilitator console on a real phone, a fresh AI building from the kit alone.
5. Our own deck has small-text warnings from `check_deck.py` (e.g. `.sv`, `.hint`, `.sn` at .6-.75em); live deck not changed.
