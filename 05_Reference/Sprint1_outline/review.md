# Review report (v9, 7 Nov 2026)

## Changes in v9 (slide-by-slide clean-up)
- Removed the top day ruler from every slide. Time now shows in the heading label and the footer only.
- Opening slides with the five-block bar: the heading labels no longer repeat the time ("Example 1 of 2", "Before you ask AI" …).
- Content on slides 6, 9, 10, 25, 29, 30 and the practice rounds is centred vertically instead of hugging the top.
- Slide 1: removed the meaningless dashed box; the measure line now reads "09:00–09:45 · 45 min".
- Slide 2: each stage is one continuous block, so there are no more unlabelled slivers.
- Slide 5: labels are now "User says" / "AI replies".
- Slides 6 and 7: removed the icons that didn't match; the model card uses sentence case.
- Slide 8: icons now match their labels (goal, tasks, journey), with a labelled "pick one" arrow.
- Slide 14: numbers are "01–09".
- Slides 15–17: labels added to the drawings (chats · instructions · files, "not needed"); the "Our example" rows line up.
- Slide 20: the loop now has direction arrows, one colour and kit labels.
- Slide 21: Green / Yellow / Red in sentence case.
- Slide 22: redrawn in the kit's line style (gear → bulb), with captions on one line.
- Slide 23: the 2-minute block is labelled, and all blocks are outlined.
- Slide 26: the lens now points at the empty side of each band instead of covering the text.
- Slide 27: the mission card stops in the gap between builder and tester; the panel is tightened.
- Slide 29: the sticky notes are clear of the funnel, the kept note exits below the spout, and the feedback shows as 3 wide rows.
- Slide 30: before and after side by side; columns who / what / by when; "Still open"; steps shown as time ranges.
- Checks: all 39 slides at every click step, and part-way through the animated slides. Nothing touches the footer, nothing overflows, no errors. Reduced motion and print both work. The previous version is in `previous/index-v8.html`.

---
(v8 notes below)

# Review report (v8)

## Changes in v8 (design kit applied)
- The whole deck is re-skinned with the CoLab design kit. Colours: warm paper, ink, drafting red #C9463A. Type: system sans, with mono for labels, times and indices. The icons are the kit's thin red line set, each with one solid detail.
- Every card has a full hairline border and a corner index. The top and left stripes are gone. Follow-up prompts show as "ask →", verdicts as bordered boxes, and stamps as drawn double rings.
- Every slide has a title-block footer (project · section · time · slide no. · rev, or "fictional" for examples) and a thin day ruler at the top with a red marker at the slide's time. The practice bank shows "any time" and has no marker.
- The decorative rings are removed. The Opening and Sprint 1 title slides now have drawn illustrations: a pen drawing the scenario card, and nine dashed boxes filling with the action icons.
- Breaks, lunch and the transition show as dashed outlines. The deck controls are moved to a quiet top-right bar.
- Checks: all 39 slides at every click step, with nothing touching the title block, no overflow and no errors. Reduced motion shows the final frames. The print view gives 39 slides plus notes. Fixed during the build: a gap in the line drawing (dash length), the opening title size, the dark timeline labels, and the practice bank times. The previous version is in `previous/index-v7.html`.

---
(v7 notes below)

# Review report (v7)

## Changes in v7
- Added 9 Sprint 2 slides (22–30) after the Sprint 1 check-in, built from CoLab_Sprint_2_Slide_Handoff.html (used as content context, reworded). The meeting assistant example runs through all of them.
- Big titles are now "Sprint 1" and "Sprint 2" with no names. The deck title is "CoLab Day 2".
- New click-driven motion: drawn and spinning gear, growing time bar, typing bubble, stamp reveals, a moving lens, a card handoff, a card deal, a funnel and a before/after wipe. All of it is offline CSS/SVG, and reduced motion shows the final states with no animation.
- Kept from the handoff: locked 45 / 60 / 30 min blocks (the minute splits are marked as a proposal in the notes); the tester chooses the challenge (Option B); "not useful for this mission" rather than "wrong"; sandbox data only; Green / Yellow / Red handling; open logistics in the notes; no Speed Dating, scoring or cross-table content.
- Fixed during the build: the title ring overlapped the illustration; the funnel was too small and its notes overlapped; the typing dots stayed visible under reduced motion; the at-a-glance and challenge slides were sparse.
- Checks: all 39 slides with every click step, no overflow and no errors. The print view gives 39 slides plus notes. The previous version is in `previous/index-v6.html`.

---
(v6 notes below)

# Review report (v6)

## Changes in v6
- Added slide 2, "Today's journey": a 09:00–17:00 time bar (block widths match the real minutes). Five clicks light up Opening → Sprint 1 → Sprint 2 (2A, lunch, 2B) → Sprint 3 → Presentations & closing. Each stage card has small timestamps and a "Leave with" line.
- Break (11:00), lunch (12:00) and the transition/Sprint 3 briefing (13:30) are shown in grey with labels. The 17:00 finish is marked.
- All times were checked against the 15-row master schedule in CoLab_Day2_Detailed_Timeline.md. Undecided items (test pairing, nominees, voting method, awards) are in the notes only.
- Sprint names are placeholders ("Sprint 1/2/3") until final names are chosen. Grouping cross-table testing and the final fix under Sprint 3 is a presentation choice.
- Checks: all 30 slides rendered with no overflow, no clipped bar labels and no errors. The previous version is in `previous/index-v5.html`.

---
(v5 notes below)

# Review report (v5)

## Changes in v5 (Sprint 1 decluttered)
- Removed from the slides (now in the speaker notes): the "Already done · needed now · not needed?" chip, the "why?" line, the hint lines, the "Reference, not a checklist" pill, the top progress rail on the action slides, the subtexts under "Choose where to start", and the "have ready" line on the check-in slide.
- Added the LinkedIn worked example to every action. The results vary (Needed now / Not needed / Later), so the actions read as a menu. The examples come from the opening source file (Decision Trap 2, Round 6, Round 7, Round 8).
- The method animation now runs the LinkedIn example. The compare boxes and loop line were removed, leaving one caption per click and larger boxes.
- Note on the Sprint 1 brief: the brief asked for the done/needed/not-needed interaction. It is kept as an optional prompt in the notes, by user decision.
- Checks: all 29 slides rendered with no overflow and no errors. Reduced motion stops all animation. The print view gives 29 slides plus notes. The previous version is in `previous/index-v4.html`.

---
(v4 notes below)

# Review report (v4)

## Changes in v4
- Removed the "Decide alone → Tell a partner → Discuss" step chips from all slides. Facilitation is left to the educator.
- Opening now has 2 Decision Trap examples (Reject, Modify) and 2 first-scenario examples (Reject, Accept). Each ends with a revealed verdict and a short reason, ready to present.
- Example 2 of the first scenario shows a filled-in scenario card, as a model for learners' own card.
- Practice bank rounds are simplified to: situation → question → choices → follow-up.
- All verdicts and reasons come from the debrief directions in the source file. Trap 2 uses the Round 5 content; Scenario 1 combines the Round 2, 3 and 8 debriefs.
- Fixed: scenario example 2 ran off the slide (the shared-case line was removed from the scenario slides).
- All 29 slides re-rendered: no overflow, no errors, no "PAA". The previous version is in `previous/index-v3.html`.

---
(v3 notes below)

## Changes in v3
- Added 9 opening slides (09:00–09:45) before Sprint 1, and an 8-slide optional practice bank at the end. The deck is now 27 slides, titled "CoLab Day 2 Morning".
- Opening slides use the same method as Sprint 1: presenter-controlled steps, conceptual icons, no screenshots or full prompts, debriefs in the speaker notes. A timeline bar shows which of the five opening blocks is running.
- Practice bank links jump straight to each round (link by slide number, e.g. `index.html#22`).

## Checks against the sources
| Check | Result |
|---|---|
| Agreed opening times unchanged (8 / 8 / 8 / 6 / 15 min) | Pass |
| Builds on Day 1 deliverables; no broad re-planning | Pass |
| Learner chooses the scenario before AI; AI critiques, learner decides | Pass (slides 5–6) |
| Both accept/reject reflection questions kept | Pass (slide 7) |
| Group Sharing kept; agreement not required | Pass (slide 8) |
| Decision Trap does not teach "first AI answer is always wrong" | Pass (takeaway + notes) |
| LinkedIn case marked fictional | Pass (footer + notes) |
| Debrief directions in notes, not on slides | Pass |
| No "PAA" remaining | Pass |
| Seven exit outcomes match the timeline | Pass (slide 9) |
| Sprint 1 handoff checklist (from v2) | Still passes |

## Rendering checks (headless Chromium, 1600×900)
- All 27 slides at their final step: no overflow, no cut-off labels, no script errors.
- Fixed during the build: the Decision Trap slide overflowed (the takeaway now replaces the follow-up on the last click), and a timeline label was clipped.
- Practice bank links, slide-number links, the print view (27 slides plus notes, PDF render) and reduced motion were all exercised.

## Limits / open items
- **Round selection is a proposal.** The main flow uses Rounds 1 and 3; the source file leaves it undecided. Moving rounds from the bank into the main flow needs time taken from another block.
- **Pair challenge vs Group Sharing:** the timing and relationship are undecided. The deck keeps Group Sharing as agreed.
- **Pacing:** slides 4–5 share 8 minutes. The worked example should take about 2 minutes. This is not tested with learners.
- **Sprint 1 briefing slot:** still unallocated.
- Not tested on the projector. This review was done by the builder, so it is not independent.
- The previous version is in `previous/index-v2.html`.
