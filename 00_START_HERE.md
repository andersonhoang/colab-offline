# COLAB PROJECT: Day 2 "CoLab BUILD" (09:00-17:00)

**Read this first.** It is the map of what is current. Read only the files your task needs. Updated 18 Dec 2026.

## How we work
- `AGENTS.md`: the three chats (Planner - Reviewer, Slide Editor, Controlling PC), the review checklist and the safety rules.
- Edit section files only; rebuild the full deck after the owner agrees. No backup copies: commit a checkpoint before a task, and roll back with git.
- Finished plans move to `06_Archive/`. Don't read the archive unless you need history.

## The deck (`01_Deck/`)
| File | What it is |
|---|---|
| `sections/*_part_review.html` | **The files you edit.** 5 sections: Opening, Sprint1, Sprint2, Sprint3, Present. Each works offline on its own. |
| `build/build_deck.py` | Builds the full deck from the sections. Run only after the owner agrees. |
| `build/signal.js`, `signal.css` | Sticker badge and server sync, built into the deck. Owned by the backend work. |
| `CoLab_Day2_Deck.html` | The built deck: 53 slides (Opening 1-9, Sprint 1 10-18, Sprint 2 19-40, Sprint 3 41-48, Present 49-53). **Never hand-edit.** |
| `facilitator.html` | Offline facilitator console (the deployed one is in `03_Backend_Handoff/colab-day-2/app/public/`). |
| `trials/` | Old prototypes and backups (history only; no new backups). |

Saved learner data (localStorage): `colab-day2::opening-card` (nm, who, a, b, c), `colab-day2::mission-card` (agent, user, task = "User journey", nm, input, exp, scope, off, _fromCard, r1, r2, opinion), `colab-day2::back-at`, `colab-day2::break-at`.

## The day plan (`02_Plan/`)
- `CoLab_Day2_Detailed_Timeline.md`: the original timeline. The slide rail and journey slide hold the final times (Sprint 3 13:45, Present 15:20, end 17:00).
- `Final material/Opening_LinkedIn_PAA_Practice_Questions.md`: practice questions for the Opening.

## Backend and deployment (`03_Backend_Handoff/`)
| File | Status |
|---|---|
| `CURRENT_STATE_START_HERE.md` | **The backend AI's live status.** What's deployed, IDs, next steps. Read first for any backend task. |
| `DEPLOY_PLAN_vercel_supabase.md` | The deploy plan (sections 0-9) and the owner's open decisions (section 7). |
| `PLAN_realtime_jump_and_stickers.md` | **Next backend work, in releases:** R0 verify what's live → R1 host role → R2 Realtime stickers → R3 "Bring everyone here" (plus the grid view) → R4 Auto follow. |
| `Backend_facilitator_rules.md` | Fixed request and response shapes. Still in force. |
| `Backend_implementation_plan_SUGGESTION.md` | Its section 6 holds the dry-run test list (deploy plan step 9), not yet run. |
| `colab-day-2/` | The live app (`app/`), tests, database notes and dated release notes. |

## Design kit (`04_Design_Kit/`)
- `DESIGN_RULES.md`: the kit rules (hairline cards, one radius, no stripes, no small print).
- `components/`: shared pieces built into the sections: `stepper`, `typing`, `mycard` (the My card pop-up) and others.

## Reference (`05_Reference/`)
- `GPT_test_runs/`: the LinkedIn PAA test runs, skill versions and logs (the source for the "Replay of a real run" slides). `connector_ui/` has screenshots with the owner's account details: never put them on slides.
- `GPT_test_runs/posting_rework_plan.md`: posting plan; Part B may not have run.
- `Linked PAA V2/`: the example agent's skill. GPT writes it; don't edit it.
- `Mission_Cards/`, `Sprint1_outline/`: earlier source material.
- `screens_mycard_fix1/`, `screens_mycard_deck/`: review screenshots for the My card work.

## Archive (`06_Archive/`)
Finished or replaced plans, kept for history: early Sprint 1 plan and brief, Opening review log, Sprint 2 move plan, backend follow-ups, the old backend handoff and sticker prompt, and the old `HANDOFF_NEW_CHAT.md` (replaced by this file).

Not in this repo: the 125 MB master .pptx and the old `Claude Output/FINAL` folder.
