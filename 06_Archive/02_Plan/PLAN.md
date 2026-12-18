# Sprint 1 — Make It Work: presentation plan (awaiting confirmation)

## Deliverable
`Claude Output/sprint-1/index.html`: one self-contained web presentation, opened by double-click and run offline.
Also included: `outline.md`, `references.md` and `review.md`.

## Sources
- Material/Sprint_1_Slide_Building_Brief.md (governs)
- CoLab_Day2_Detailed_Timeline.md (schedule, check-in definitions)
- CoLab BUILD Master Deck v4.pptx, slides 131–137 (colours, fonts and look only; the halfway announcement and table-case rules are superseded)

## Slides (about 8–10, 16:9)
1. **Sprint 1 — Make It Work.** Goal: "Build and test your first working PAA", implementing the Day 1 design.
2. **The 9 actions at a glance.** A quiet overview grid with the note "Use only what your first scenario needs".
3–5. **Interactive reveal**, 3 actions per slide. Each click brings in an action label and an animated conceptual icon. After each action comes the prompt *"Already done / needed now / not needed?"*. Earlier labels stay visible.
   - 1 Project · 2 Folder (if needed) · 3 Tools
   - 4 Instructions/skills · 5 Data sources · 6 Core workflow
   - 7 Approval checkpoints · 8 End-to-end test · 9 Inspect, fix, rerun
6. **Process in motion.** One animated example moves through input → actions → approval pause → output. It is then compared with the expected result, the instructions are fixed and the run repeats. This shows "build one capability, test it, check the result, continue".
7. **Your next action.** "Choose where to start. What will you do next, and how will you check it works?"
8. **Build reference.** A static, readable list of the 9 actions, with the method loop and "facilitators are circulating". It is safe to leave on screen for the whole hour. Nothing autoplays.
9. **Stop building: check-in.** 10 minutes of facilitator verification, then 5 minutes for stickers. Green = passes twice with no fixes. Yellow = runs, but the output is flawed. Red = cannot complete. Have your input, expected result and actual output ready.

## No spoon-feeding
- No screenshots, click targets or full prompts. Only simple drawn icons (folder, plug, document, pause hand, loop).
- The animation shows *how the process flows*, not *which buttons to press*.
- Learners decide which actions apply; nothing is pre-marked as correct.

## How it runs
- The presenter controls every step. Click, Space or → brings in the next element; ← goes back.
- On-screen previous/next buttons, a progress bar, F for fullscreen, S for speaker notes and P for the printable view.
- Reduced-motion support: the final states are fully readable without animation.

## Speaker notes
These hold the longer action explanations and the tool-vs-data-source distinction (3 vs 5). They also tell the host to set approvals before testing, assign host and facilitator duties, and include an **open item**: the pre-sprint briefing slot is still unresolved (the deck does not change times).

## Review
After the build I check every slide against the brief's handoff checklist. I also open the deck in a browser to check clipping, navigation and contrast. Findings go in review.md.

## Notes
- Your folder setup will be left alone: no changes to jobs.json, outputs/ or the sources.
- Because "Claude Output" sits next to `work` and `outputs`, a scheduled Codex run might treat it as a new job. To avoid that, put it under `outputs/`, or tell Codex to ignore it.
