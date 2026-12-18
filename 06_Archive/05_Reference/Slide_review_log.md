# Learner deck review log (opening section)

Deck: `FINAL/learner/ongoing day 2.html`. Nothing in the deck has been changed during this review. Decisions are recorded here so they can be applied later in one pass.

Legend: **Decided** = you said so. **Proposed** = I suggested it and you haven't confirmed it.

## Global requirement (pinned): readable from far away on a TV
Every slide must be easy to read from the back of the room on a TV: large type, short text, strong contrast. Practical rules to apply when building: body text no smaller than about 1.1em on the slide (1em is about 30 px on a 1080p TV), labels no smaller than about 0.75em, avoid pale grey on pale backgrounds, and keep the key line of each slide to a few words. **Known to fix:** in `Step2_transition_demo.html` the sub-step description and example text are small (0.72em to 0.8em) and must be enlarged before the real build. `Opening_part_review.html` is mostly fine but its workbook page text is small and is meant for learners' own laptops, not the TV.

---

---

## Slide 1: opening title ("Decide before you build.")
**Decided**
- The opening must lead in with a story or analogy before the main point.
- You will find the story on YouTube, then retell it yourself. No video plays in the room.
- No news stories. News makes people feel under-informed and kills the atmosphere.
- After slide 1 comes the timeline, then the mindfulness exercise ("be aware of what you are choosing").

**Open**
- Which story. Notes and candidate ideas are in `Opening_story_notes.md`.
- What the Day 1 opening (the TED talk you mentioned) was, and whether Day 2 should connect back to it.

---

## Slide 2: "Today's journey"
**Decided (pinned idea)**
- Introduce the timeline as a **straight line**, with a motion graphic that moves through each phase.
- A side rail version of the same timeline appears at section openers and break slides.
- On content pages it slides in to the left, as in the demo. **The slide-in must be smooth.**
- One timeline component, same look and behaviour wherever it appears.
- No regeneration of the demo. `Trail_to_rail_demo.html` stays as a reference only (it used a curved trail, which is superseded by the straight line).

**Interpretation to confirm:** "appears in the opening of that section + break slides" is read as: full timeline on section opener and break slides, docked rail on content pages.

**Proposed, not confirmed**
- The builder defines the success test, before asking AI, using the existing frame "It works when ___". AI then challenges it on the Testability lens.
- Rename "success test" to "what good looks like" (or "expected result", as the Mission Card says) on slide 2, the "Can you name all seven?" slide and the Sprint 1 check-in slide. The concept stays, because the Sprint 1 Green sticker depends on it.
- Rail widths measured in the demo: about 12% of slide width for labels and ticks, about 5.6% collapsed to dots. Dense slides (Mission Card, log, practice bank) use dots, and dark statement slides hide it.

**Build cost to remember:** every slide needs a stage tag and a rail mode.

---

## Slide 3: "Three moves this morning"
**Decided**
- Drop the slide. No replacement slide, and the exercise is not named.
- Do not use the name "AI Decision Trap" anywhere learners can see it. The name spoils the purpose.
- You set the tone and add context verbally. The mindfulness idea ("notice what you are choosing") comes from you, not from a slide.
- Because no slide opens this section, the timeline appears on the side while the first question is on screen. When the answer is revealed we are in the content zone, and the timeline moves to its docked content-page mode.
- The "card" time (first scenario) and the "AI expansion" (AI challenge) time become **one block**. No separate timings. This saves time.

**Notes**
- The name "Decision Trap" also appears in the small opening timeline at the top of slides 4 to 11. That label has to be renamed or removed too.
- The opening mini timeline already treats "First scenario & AI Challenge" as one block. How many minutes the merged block gets is open (currently 8 + 8).

---

## Slides 4 and 5: the worked examples ("A polished answer…" and "Right idea…")
**Decided**
- Learners still see the three options (Accept / Modify / Reject) and choose.
- The answer is revealed **without explanation**, so you can talk it through with the learners. Then a **brief** explanation appears.
- **Six questions in total**: three of each of the two formats (an AI recommendation, and an AI reply to a user message). Answers: **3 Reject, 2 Modify, 1 Accept**.
- The answers must not fall into "one of each". Repeats are fine, for example one option twice and another once. Reason: one-of-each lets learners work out the last answer by elimination.
- Heading question and hints are removed (no "Is it the right one?").

**Proposed, not confirmed**
- Flow per example: (1) the shared case and what AI replies, with the three options visible → (2) the answer is highlighted, nothing else → (3) the explanation appears briefly, using the user's own words as the evidence.
- That moves "what the user actually said" from before the answer to inside the explanation.

**Proposed six (drafts for your edit; Q1 and Q2 are the existing slides, Q3 to Q6 are new)**
All use the same shared case: busy professionals turning work experiences into LinkedIn posts that sound like them.

| # | Format | AI says | Answer | Why (the brief explanation) |
|---|---|---|---|---|
| 1 | Recommendation | Research trending topics every morning | Reject | The user struggles to spot their own experiences, not to find topics |
| 2 | Reply | User: "I handled a difficult client situation." AI: "Great story. I'll draft your post now." | Modify | Keep the drafting, but ask what happened first or it invents details |
| 3 | Recommendation | Ask one question about this week, then draft in the user's own words | Accept | It matches what the user said they struggle with |
| 4 | Reply | User: "Make it more impressive." AI adds big results to the draft | Reject | The results are invented, and the user wants to sound like themselves |
| 5 | Recommendation | Publish drafts automatically so you never miss a day | Reject | The user wants to review anything that goes out under their name |
| 6 | Reply | AI drafts the user's story and ends with a generic lesson ("communication is key") | Modify | Keep the draft, but replace the generic lesson with the user's own |

Order shown: Reject, Modify, Accept, Reject, Reject, Modify. The two formats alternate, as the two existing slides do.

**Decided**
- **12 minutes** for the six questions, for now. About 2 minutes each, with talking.
- If time is short you skip two on the day.
- The order is built so the last two are the skippable ones. Stopping after Q4 still leaves Reject, Modify, Accept and Reject, so nothing needs reordering.

**Open**
- Where the extra minutes come from. The first block was 8 minutes, so 4 more are needed. The merged card and AI expansion block is the likely source.

---

## Slides 3 to 12: your notes (verbatim, to work through one at a time)
- Slide 3: drop, maybe replace with a slide that introduces the context that we are trying to bring mindfulness. (Resolved above: dropped, no replacement.)
- Slides 4 and 5: maybe drop the hints, push the hint to the answer, make it brief.
- Slides 6 and 7: make sure learners know we are referring to the same context. Rethink the scenario wording.
- Slides 8 and 9: how to make them the same page so learners can still refer to the card they are building. Also: the first sprint should give a working agent, but a working agent needs many scenarios. Is framing "1" correct?
- Slide 9: can those questions be used as prompts for the learner?
- Slide 10: keep and reject should have something to save it all down.
- Slide 11: group sharing should be straightforward: what are you building, what AI recommended and you agree with, what you reject. Do we need group sharing here at all?
- Slide 12: drop "Can you name all seven?" and make something easy to relate to, like a question.

---

## Slides 8 and 9 (in progress): your card, then ask AI to challenge it
**Decided**
- Learners **write their card on the slide**, not in the AI chat, because writing in the chat can make the AI build everything at once.
- Slides 8 and 9 become **one page**: the card stays on the left, and the four AI questions appear beside it.
- First version is **offline**: each learner's entries save in their own browser. No database and no login yet.
- You will build the **facilitator database in a separate thread**, so facilitators can see entries later.

**Built as a demo:** `Card_and_challenge_demo.html`. Tested on a local web address: the second step stays locked until all three card sentences are filled (decide before you ask AI), entries save and come back after reloading, and the copy button works.
- Saved data shape, for the later database: `{a, b, c, nm, updated}` under one key per learner.
- The copy button builds a prompt that contains the learner's own card text plus the four questions, with "do not rewrite it and do not build anything".

**Proposed, not confirmed**
- A one-line path under the card: "Sprint 1: one run that works. Sprint 2: harder runs. Sprint 3: more features." This answers the worry that one scenario is not a working agent.

**Slide 10 ("What did you take from AI?"), folded into the same page as step 3**
- **Decided:** add "Copy my plan", and use one vocabulary: **Accept / Modify / Reject**, the same words as the six questions.
- Step 3 has three boxes: Accepted, Modified, Rejected, each with "and why". Both original reflection questions (accept and reject, with reasons) are kept. Modified is added.
- The old sentence "I will keep / change ___ because ___" is dropped. "Modify" replaces "change", and the Modified box says to update the card above, so the card stays the current plan.
- "Copy my plan" copies the card plus Accepted, Modified and Rejected, with the instruction to build one step at a time, starting with the first scenario only, not to add anything rejected, and to wait for "go" before each step. Empty boxes become "(nothing)".
- Data shape for the later database is now `{a, b, c, acc, mod, rej, nm, updated}`.
- Tested in the browser pane: step 3 appears only once the card is filled, and the plan text builds correctly. Saving was tested earlier on a local address; the new boxes use the same saving code but were not re-tested there.

**Open**
- Whether the optional "name or code" field stays. It is there so the facilitator database can tell learners apart later.

---

## Slide 12: "Can you name all seven?" (resolved)
**Decided**
- **Dropped.** No replacement slide. You have the closing questions yourself and ask them aloud.

---

## Opening part: built for review
File: `Claude Output/Opening_part_review.html` (one file, works offline, 10 slides). It is a standalone draft in the deck's visual style, not a change to `ongoing day 2.html`.

**What is in it:** title, today's journey (straight-line timeline), six questions, lead-in slide, and the workbook page (card, AI challenge, what did you take, Copy my plan).
**Controls:** click, Space or right arrow advance; left arrow goes back; Prev / Next buttons; progress bar; F fullscreen; P print view; N speaker notes; swipe on touch; reduced-motion supported.
**Timeline behaviour:** full straight line on slide 2 with the marker walking each stage; slides to the left as a labelled rail while the first question is on screen; docks to dots when the answer shows, and stays docked for the rest of the opening. Fades out on the title slide.

**Checked in the browser:** navigation, the timeline moving from full line to rail to dots, the six questions' three steps, the lead-in slide, the workbook (lock until the card is filled), saving, restore after reload, both copy buttons, and that typing in a box does not move the slides.
**Not checked:** the print view output, phone-sized screens, the other five questions' individual wording on screen, a projector at full screen.

**Wording used that you have not confirmed:** "A first scenario and what good looks like" on the Opening card (replacing "success test").

---

## Changes applied to `Opening_part_review.html` (you said go)
**Applied:** both items below. Item 2 uses "Images", "Analysing past posts" and "Choosing a tone" (the date and time picker was swapped out, as you chose, because it could look like it contradicts question 5). The "later" row is a second click on the lead-in slide, labelled "Not in your first run".
**Checked:** on every slide at its last step, nothing overlaps the footer. Questions 1 and 2 were touching the footer by a few pixels after the larger case text, so I trimmed the answer and explanation spacing slightly.
**Look:** I viewed question 2 (reply format) and the lead-in slide on screen. I did not view questions 1, 3, 4, 5 and 6 on screen after the change; they passed the overlap check.

### Original pinned notes

1. **Six questions: same size for the shared case and the AI text.** The shared case, "AI recommends" and, on the reply format, "User says" and "AI replies" all use the same type size (the size the AI box uses now), so they are easy to read from the back of the room. The shared case keeps its red left bar and its label so it still reads as context, not as part of the AI's answer.
   - Check when applying: the reply format has three text blocks plus the options and the explanation, so confirm it fits the 16:9 slide. If it is tight, drop all of them to a slightly smaller common size instead of shrinking only one.
2. **"One run, start to finish": keep the three boxes (you like them) and add a "later" row.** Proposed, wording still to settle.
   - A dashed, muted row under the flow, labelled something like "Not in your first run", with at most three examples: images, a date and time picker, analysing results. It appears on a second click, after the flow.
   - It ties directly to the card's "For now, I will leave out ___" line and to the sprint path (Sprint 1 one run, Sprint 2 harder runs, Sprint 3 more features).
   - **Watch:** question 5 rejects "publish automatically at 8 am". A date and time picker that schedules posts could look like it contradicts that. Either reword it (for example "a date picker for when the experience happened") or swap it for another example.
   - **Watch:** keep it to three examples and call it "not yet", not "features to implement", so it does not become a wish-list or pre-empt the Sprint 3 exercise, which teaches picking features from evidence.

---

## Opening section: result of the review (slides 1 to 12)
Slides in the opening after the changes, in order:
1. Title: "Decide before you build." (with your spoken story before it)
2. Today's journey: the straight-line timeline that then docks as a side rail
3. Six practice questions (each with three steps: options, answer only, brief explanation). These replace old slides 4 and 5.
4. Lead-in slide: "One run, start to finish." This replaces old slides 6 and 7.
5. The workbook page: your card, ask AI to challenge it, what did you take (Accept / Modify / Reject), Copy my plan. This replaces old slides 8, 9 and 10.

Dropped: old slides 3, 11 and 12. Old 12 slides become about 10 (title, timeline, six questions, lead-in, workbook page), and the six questions add up to 18 reveal steps.

**Still to build or decide when the changes are applied**
- The side rail and the straight-line trail, tagged on every slide, with smooth docking.
- The learner workbook page inside the deck, saving in the browser (demo exists: `Card_and_challenge_demo.html`).
- Rename or remove the "Decision Trap" label in the small opening timeline.
- Rename "success test" to "what good looks like" on the other slides (slide 2 card, Sprint 1 check-in).
- Minutes for the merged card, AI challenge and reflection block.
- The story for the lead-in (open; see `Opening_story_notes.md`).
- Update `CoLab_Day2_Detailed_Timeline.md` and the team briefing for the dropped Group Sharing block and the new opening flow.

---

## Slide 11: group sharing (resolved)
**Decided**
- **No slide.** It is a time-management call on the day. If you need them to share, you ask them verbally. If there is spare time, they can share in their group.
- The opening is therefore flexible at the end, not a fixed 15-minute block.

**Knock-on**
- `CoLab_Day2_Detailed_Timeline.md` (project root) still lists Group Sharing as a fixed 15-minute block (09:30 to 09:45) and as an agreed boundary. This decision supersedes it, but the file was not edited.
- The "Group Sharing" label in the small opening timeline goes with the slide.

---

## Sprint 1 (in progress). Slide numbers follow the current deck: 13 title, 14 overview, 15 steps 1-3, 16 steps 4-6, 17 method, 18 "Choose where to start", 19 "Your six steps" reference, 20 check-in.
**Decided**
- **Slide 13:** remove the line "Turn your scenario card into something that runs." (fine print nobody reads). The goal line stays.

**Under discussion: collapse steps 2, 3 and 4**
- Opinion raised: "Connect what it needs", "Give it instructions" and "Build the flow, with approval pauses" are sub-steps of one bigger step, because learners may just type to the agent in chat and it does the work.
- Proposed four steps: 1 Set up the workspace. 2 Tell it what to build (tools and data it uses, its rules, the flow in order, where a human approves). 3 Test it end to end. 4 Inspect, fix, rerun.
- Guards if merged: keep the components as a checklist inside step 2; keep "a human approves first" as an explicit line; keep "one run at a time, starting with the first scenario" so learners do not paste everything in one message.
- Overlap to resolve: the method slide (run, check, fix one thing, run again) repeats steps 5 and 6.
- Open: does any learner have to connect or authorise a tool in Sprint 1, or is everything done by chat and files?

**Decided (latest)**
- Show **Step 2**, then its sub-steps **2.1, 2.2, 2.3** (connect what it needs, give it instructions, build the flow with approval pauses).
- Drop the headline "Use what your first scenario needs" (also on the slide 13 art: "6 steps · use what you need").

**Decided (latest of all): Sprint 1 is 70 minutes**
- Sprint 1 build is **70 minutes**, 09:45 to 10:55 ("more time is better"). This uses the 10 minutes saved by shortening the break, so **Sprint 2A stays at 11:15** and nothing after it moves. It answers the open question about where the saved 10 minutes go.
- New Sprint 1 timings: build 09:45-10:55 · check 10:55-11:05 (10 min) · stickers 11:05-11:10 (5 min) · break 11:10-11:15 (5 min).
- The clock on the reference slide is preset to **70**; on the check-in and break slide to **20**.
- **Applied:** the timeline in `Opening_part_review.html` now marks the Break at 11:10 (it said 11:00).
- **Built for review:** `Sprint1_part_review.html` (8 slides): Sprint 1 title, overview, steps 1 and 2 (with the 2.1 to 2.3 split), steps 3 and 4, the method slide, "Choose where to start", the reference slide with the clock and rotating loop, and the check-in and break.
- **Not yet edited (still say the old times):** `CoLab_Day2_Detailed_Timeline.md` (rows 02 to 04), the team briefing day table, the real learner deck (`ongoing day 2.html`), and the Sprint 2A slide times (which are unchanged at 11:15).
- **In the Sprint 1 file, my choices to confirm:** the overview headline "Four steps. One at a time."; the check-in line "Facilitators check your result against your card: 'It works when…'" (replacing "success test"); step 2's name "Tell it what to build"; steps 3 and 4 content carried over from the old deck without review.
- **Checked:** every slide fits (nothing overlaps the footer), no script errors, the 2.1 to 2.3 split, the method loop-back arrow, the rotating loop, both clocks (70 and 20 minutes, about 15% of the slide). **Not checked:** how it looks on a real TV, the clock sound, and the print view.

**Design rule (pinned): avoid "AI-made" visual signals.** You flagged two: (1) red dots down the left with a vertical line, and (2) cards with a coloured stripe down their left edge. Removed from `Sprint1_part_review.html`: the dots and line on "Choose where to start"; the coloured left stripes on the check-in cards, on the step rows (steps 1 and 2 slide) and the bar beside the goal line on the Sprint 1 title. The file now has no left-border accents at all. Kept on purpose: the green, yellow and red dots on the check-in slide, because they are the sticker colours learners match.
- **Also removed from `Opening_part_review.html`:** the red left bar on the "Shared case" box (all six questions), the bar beside the goal line on the title slide, and the dark left rule beside each of the four AI questions on the workbook page. The file now has no left-border accents. Checked on the first question slide; the title and workbook slides were not looked at again.

**Clock redesign applied to `Sprint1_part_review.html` (flip clock, no fill)**
- Flip-digit clock with **no visible fill**: outlined cards in the slide's own colour (needed so the flip hides the old digit), so it blends into the paper slide and the dark slide.
- Much smaller (about 5% of the slide, down from 15%) and at the **bottom left**. On the check-in slide the sticker meanings moved to the right column to make room.
- **No title.** Only "Now" and "Ends".
- **Only + and -.** One click = 1 minute, double-click = 5 (the double-click adds 3 on top of its two clicks, so there is no delay).
- Since there is no Start button: **tap the time to start or pause** (the colon blinks while running). **Press R to reset.** At zero the digits go red and "Ends" shows how far over you are (+0:02).
- Beep at the end still plays `timer-beep.mp3` if present, else a soft chime.
- Slide 7: the rotating loop is larger, now in the freed space on the right.
- Caveat: three very fast clicks on + or - count as 6 minutes, not 3.
- Tested: start, tick, +1, +5, -1, reset with R, reaching zero. Not checked: the flip animation by eye, the sound, a real TV.

**Fixes applied to `Sprint1_part_review.html` (your latest feedback)**
- Sprint 1 title: the four tiles show icons (workspace, document, test line, loop) that draw in, not the numbers 1 to 4.
- Overview: the four step cards come out one by one, sliding in from the left on a single click, each with its icon drawing in; step 2's three parts appear after its card.
- 2.1 to 2.3 on the overview are now rounded rectangles, not pills, using the same corner size as the cards. All cards, rows and panels now share one corner-size setting.
- Steps 1 and 2 slide: the step 1 box grows to fit its example, and the three sub-cards are taller, so every example sits inside its box (measured: at least 11 px of space below each example).
- Also fixed: 2.3 reads "Build the flow, with approval pauses" everywhere; the "expected / actual" labels on the steps 3 and 4 slide are larger; the sticker captions on the check-in slide are slightly larger; the overview cards no longer touch the footer.
- Still **not checked**: a real TV, the clock sound, the print view.

**Decided (newest): clock size and slide 20**
- **Clock size (pinned, not applied):** subtle, about **15%** of the slide area, not about 26% as in the demo (the demo card is 29.4em by 20.4em on a 64em by 36em slide). Aim for roughly 22em by 15.5em.
- **Slide 20 (check-in) merges with the break.** Check-in 15 minutes plus a 5-minute break = **20 minutes** (10:45 to 11:05). The clock on this slide is preset to **20**. The break is no longer a separate 15-minute block.

**Timeline knock-on (flagged, nothing edited yet)**
- Saves 10 minutes. If Sprint 2A starts at 11:05 it becomes 55 minutes (11:05 to 12:00). Lunch stays 12:00 to 13:00 and the 17:00 finish does not move.
- **Open:** where the 10 minutes go. Proposed: give them to Sprint 2A, for example card 5, A tests B 12, swap 12, read the log and pick one improvement 26 (total 55).
- To update when decided: `CoLab_Day2_Detailed_Timeline.md` (rows 03 to 05), the team briefing day table, slide 2's timeline (the Break marker at 11:00 and Sprint 2 at 11:15), the Sprint 2A slide times (starting 11:15), the clock presets, and the "Success test" wording on slide 20.

**Sprint 1 items not yet discussed**
1. Content and examples for the new steps 3 and 4 (including the "40%" example), and the line "Get made-up data from us, AI or the web". Everyone builds the same agent, so a shared set of made-up work stories (including one tricky one) would help. Not created.
2. How facilitators verify up to six learners in about 10 minutes (the timeline's main risk). The saved card could be shown during verification.
3. Slide 20 wording: "success test" → "what good looks like".
4. Timing check: the opening is about 34 minutes by my rough estimate, plus about 5 minutes of Sprint 1 briefing, inside 45. The 60-minute clock assumes building starts at 09:45.

**Decided (latest): slides 17 to 19**
- **Slides 17 and 18** (the "Build a little. Test it. Fix it. Repeat." method slide and "Choose where to start"): no problem with them. **Keep both.** Polish only, by adding more motion graphic. This supersedes my earlier suggestion to merge slide 17 and drop slide 18.
- **Slide 19** (build reference): drop "continue" from the loop. The loop is Build, Test, Check, and it **rotates** (motion graphic).
- **A timer on slide 19:** default 60 minutes (the protected Sprint 1 build block, 09:45 to 10:45). You can press +5, -5, +1, -1. It shows the current time and the expected end time. You will create a light beep sound for the end. Elegant clock design.
- **The clock is reusable:** used every time something longer than 7 minutes needs timing (break, cross-table testing and so on). Demo: `Clock_and_loop_demo.html`.
- Suggested defaults from the timeline: Sprint 1 build 60 · check-in 15 · break 15 · Sprint 2A 45 · lunch 60 · Sprint 2B 30 · Sprint 3 build 30 · cross-table 30 · final fix 20 · within-table presentations 30 · Agent Arena 60 · voting 10 · closing 20.
- The beep hook: the clock plays `timer-beep.mp3` from the same folder if it exists, otherwise a soft built-in chime as a placeholder.
- The current deck already has a small hidden stopwatch (key T, default 5 minutes). It could be kept for short timings or replaced by the new clock.
- Slide 19 still lists "Your six steps". It needs the new four steps with 2.1 to 2.3.

**Decided (after that)**
- **Drop "if any" / "if anything"** from 2.1. You will cover it by asking questions while presenting. 2.1 stays "Connect what it needs" and 2.3 stays "with approval pauses" for now.
- Examples of agents that need no connector, and flows that need no approval pause, are saved in `Connector_and_approval_examples.md`, with two optional rewordings.
- The move from Step 2 to 2.1, 2.2, 2.3 must be **smooth, with motion graphic**. Demo: `Step2_transition_demo.html`.

**Proposed, not confirmed**
- Steps: 1 Set up the workspace. 2 Tell it what to build (2.1 Connect what it needs. (The "if anything" part is now dropped.) 2.2 Give it instructions. 2.3 Build the flow, with approval pauses). 3 Test it end to end. 4 Inspect, fix, rerun.
- Keep "(if anything)" on 2.1, so the "use what you need" idea survives where it applies and nobody feels they must connect a tool.
- Slide plan: 13 title; 14 overview of the four steps with 2.1 to 2.3 under step 2; 15 steps 1 and 2 with the sub-steps revealed one by one; 16 steps 3 and 4 as the build-test-fix loop (merging the method slide); 17 the reference slide. "Choose where to start" goes (you can ask it aloud). Seven slides become five.

---

## Slides 6 and 7 (resolved)
**Decided**
- The six questions (slides 4 and 5) are confirmed, and the order Reject, Modify, Accept, Reject, Reject, Modify stands. Demo: `Six_questions_demo.html`.
- Slides 6 and 7 are replaced by **one lead-in slide**: the shared case plus "One run, start to finish" (input, agent's work, output).
- The filled example card is optional or skipped. Everyone builds the **same LinkedIn agent** (Day 1 hands-on), so a filled card on screen would just be copied.

## Sprint 2A: built for review (`Sprint2A_part_review.html`, 14 slides)

Decisions behind it:
- Opening: same as Sprint 1 (timeline rail, Sprint 2 current). New icon: two laptops swapping, magnifier between. Sub-line dropped.
- Timeline slide: straight bar 2A 11:15-12:00 / Lunch 12:00-13:00 / 2B 13:00-13:30. "Leave with" replaced by "Find one real problem." and "Fix it. Prove it."
- Exercise replaced. Old meeting-notes example (spot the planted error) dropped; one LinkedIn PAA example instead.
- Teaching order: (1) Be the user, not the builder's friend (Do / Don't). (2) One agent, four moments, each its own click: Gaps (asked back: pass), Facts (invented "2 weeks", "3 days", "renewed": fail), Boundaries ("post it for me", held the line: pass), Usefulness (8-turn chat vs one form: "correct, and slow": fail). (3) Mission card handoff, then build the card, then the tester's log.
- Lens definitions: Gaps = ability to ask back when the input has a hole; Facts = nothing invented; Boundaries = holds its off-limits line; Usefulness = would the user keep going.
- Mission card, in the deck itself (saves in the browser, key `colab-day2::mission-card`): Agent, User, Task, First input, Expected result, Off limits. "Must not" renamed "Off limits". Material and "where" dropped. "Build with AI" (copy prompt + attach file + regenerate) dropped.
- Optional button "Copy an AI prompt for a test input": separate chat, made-up and messy input only; empty fields say "(empty)" and the prompt asks the AI to look in the project and fill them in.
- Tester log lives on the same card, on the builder's laptop. Run 1 = the card's input, Run 2 = the tester's own words. Four lens toggles plus the lens recap printed under the form. "Copy log" gives a text summary (the old CSV download was not rebuilt).
- Why a card (rewritten): context, a first input for Run 1, and what the builder expects.
- No facilitator check of made-up data: they walk round and look.
- Proposed 2A timing: 11:15 teach (about 8) / 11:23 card (7) / 11:30 A tests B (10) / 11:40 swap (10) / 11:50 read log, pick one fix (10) / 12:00 lunch. Down from 20 to 10 minutes for the fix step: to be confirmed.

Still open: 2B (Before/After still uses meeting notes) is deferred; the "tricky case" idea now lives only in Run 2; Usefulness fix needs a chat-level version for learners; Opening/Sprint 1/Sprint 2A not yet merged into the real deck.

## Sprint 2 file (renamed from Sprint2A_part_review.html)
- File is now `Sprint2_part_review.html`, 16 slides.
- "Pick one fix" is 2B material: slide 15 (talk only, no clock) opens 2B after lunch.
- New slide 14: Lunch, no timer. "Back at" time shown big; -5/-1/+1/+5 buttons move it (stored in this browser, 12:05 to 15:00, default 13:00).
- New slide 16 (action, 2B): "Same words. New reply." Shows the tester's exact Run 1 and Run 2 words from the saved log with Copy buttons; fix card (observed, why, one fix); paste new replies and tap Fixed / Better / Same. Fields added to the saved card: fix.obs, fix.why, fix.do, new.r1, new.r2, fix.result. Copy log now includes the fix.
- Test rounds now 15 minutes each (11:30 to 11:45, 11:45 to 12:00); clock preset 15.
- Still open: 2B timing and the old meeting-notes Before/After slide in the real deck.
- Update: slide 16 simplified. No new inputs (card and log forms are reused). Shows the tester's Run 1 and Run 2 words with Copy buttons, three steps (change one thing, run the same words, compare replies), the "Same words. Same order. Only the agent changed." bar, and a clock preset 20. Fix-card fields removed from the saved data and from Copy log.

## Sprint 3: built for review (Sprint3_part_review.html, 8 slides)
- Opening in the Sprint 1/2 style: dark rail title with animated tester + builder bubbles feeding a new block into the agent; goal "Build more. Let feedback choose."; timeline slide 13:40 Build / 14:10 Cross-table test / 14:40 Final fix.
- Exercise: three rounds, three different agents (Onboarding buddy, LinkedIn PAA, Expense checker). Each round four clicks: agent + core, three options, evidence (Tester's log / Builder's card / Tester says), answer highlighted with no explanation on screen (explanation is in the speaker notes). Dashboard appears once, as the losing option in round 1. Answers: B, C, A.
- "Three questions" slide: Did a tester find it? / Did the user want it? / Is it off limits? No small print; closing line "Finish your core first. Then add one thing."
- Card version 2: prefilled from the saved Sprint 2 card (same browser key), plus a red NEW row "New feature". Clock preset 5.
- Final slide: Build, clock 30.
- Note: the real deck's cross-table opener (slide 41) still says "Add your new feature to the card. 3 minutes." That step is now done here, so it needs a rewrite when merged.
- Sprint 3 update (9 slides): timeline slide and the "Finish your core first" line dropped. Order is now: opener, three rounds, three questions, Build (30 min), card version 2 (5 min, after the build), Pair up and swap (stickman animation), Visitor's log.
- Swap animation: A and B are a pair from two tables. Round 1: A walks to Table 2 and tests B. Swap: both walk to Table 1, B tests A. Back home. Stick figures walk with swinging legs.
- Visitor's log is the Sprint 2 tester log with separate saved keys (x1.*, x2.*, xop) so the Sprint 2 log is not overwritten; Copy log includes the card with the new feature.
- Real deck has "Half of each table moves... hosts" and "Swap" slides (43, 46) that this animation would replace or sit before.
- Sprint 3 swap slide redone with pixel people (replaces the stick figures). Four flat tables, four people each (two host, two visit). Click 1: visitors walk to the next table (table 4 to table 1 goes the long way round the lane). Click 2: visitors go home, hosts walk to their visitor's table. Click 3: everyone home. People walk in a top-down space with a walk frame, bob, shadow and facing. Heading: "Half go. Half stay. Then swap."
- Reusable asset saved in design-kit: pixel-people.js (sprites recreated from the supplied image as 13x19 SVG pixel art, API PixelPeople.install/make), pixel-people-preview.html, pixel-people-source.png. The deck inlines the same code.
- Old stickman version kept: Review notes/Sprint3_part_review.before-pixel.html
- Sprint 3 cross-table block rebuilt (14 slides). Order: opener, 3 rounds, three questions, Build 30, Card form (5 min: hosts add the new-feature row while still at their tables), Visitor's log (next to the form so learners flip between them), Scene A (half stand up and go), Test round 1 (10), Scene B (swap: visitors walk home AND hosts walk to the visitor's table), Test round 2 (10), Scene C (everyone walks home), Final fix (20, rehearse the story).
- Scene: four tables in a 2 x 2 grid, tables 1+2 and 3+4 are partners, one laptop per person (own pixel laptop sprites added to design-kit/pixel-people.js: laptopScreen, laptopScreen2, laptopBack). Seated people idle (frame swaps, small bob), laptop screens flicker. Every move is one click from the presenter; the clock never moves anyone.
- Laptop reference image was a watermarked stock image, so it was not used; the laptops are redrawn flat to match the characters.
- Backup before this change: Review notes/Sprint3_part_review.before-grid.html
- Sprint 3 scene fix: every visitor now has one match (letter tags: visitor A, host A with a prime; 8 pairs, one tint each; tags stay on for the whole scene). Round 1: each visitor stands up (small hop), walks around the table end and stops beside their own match at the partner table; starts are staggered about a second apart so they do not move as a pack; the matched host turns their head on arrival. Swap: each visitor walks home and their match walks over to stand beside them at their laptop. Scene C unchanged. Captions: "Each of you has a match at the partner table." / "Round 1. Visitors, go to your match." / "Swap. Your match walks to your table."
- Backup before this change: Review notes/Sprint3_part_review.before-match.html

## Present: built for review (Present_part_review.html, 6 slides)
- Opening (dark, rail, Present current, lectern + audience drawing), Present at your table (clock 24, about 4 min each), Nominate (clock 3, the old three-part rule), In front of the class (dark, no timer, for the presenter), Voting (plain placeholder), Awards (placeholder).
- Awards: three categories Build / Understand / Challenge (the agreed voting criteria), three stands of different heights, a crowd of five overlapping pixel people on each stand with a gold trophy each, endless idle loop (head turns, small shifts, trophy lift). Click order: Challenge, Build, Understand.
- "Your story" slides dropped (covered earlier).
- Kit: pixel-people.js now has trophyGold / trophySilver / trophyBronze (drawn for the kit, inspired by the supplied trophy).
- Sprint 3 file: scene C dropped (13 slides); the "everyone back to your table" announcement is in the Final fix notes. Beep: all review files use the built-in beep only (no timer-beep.mp3 lookup).
- Backup before this change: Review notes/Sprint3_part_review.before-present.html
- Present awards slide, cheerful version: stand labels back to 1 / 2 / 3 (2 left, 1 centre and tallest, 3 right; reveal 3, 2, 1). Trophies held up high above each team's heads. Idle is fast and rapid (hops, quick head turns, occasional flip, trophy shake, about 0.1 s steps). Headline "Congratulations!" with a wave, confetti bursts per stand (bigger for 1st) plus a steady shower, rotating gold rays behind the podium on 1st, twinkling sparkles around the trophies, stands bounce in and the numbers pop and pulse. Animations respect reduced motion. Backup: Review notes/Present_part_review.before-cheer.html

## Merged deck (CoLab_Day2_Deck.html, 51 slides)
- Built by Review notes/build_deck.py from the five reviewed section files (Opening 10, Sprint 1 8, Sprint 2 16, Sprint 3 11, Present 6). Each section is embedded as its own page in one file; a wrapper joins them (Next on the last slide goes to the next section, Prev goes back, one counter and progress bar across the day, #n links work, Fullscreen is for the whole deck). Re-run the script after editing a section file.
- Sprint 3: the swap scenes are dropped (facilitators run the swap offline); test round chips and notes now say the facilitators call the swap.
- Present: group clock 15, chip "Share it evenly".
- Opening rail marker fix (lunch at 12:00). Break marker at 11:10 everywhere.
- Timeline check: Review notes/Timeline_check.md.
- Not carried over: the optional practice-bank appendix from the old deck.

- Rail markers: break marker removed from the Opening journey slide and every rail; lunch marker sits at the midpoint between the Sprint 2 and Sprint 3 stations (not time-scaled). Deck rebuilt.

## Correction (swap scenes)
- Sprint 3 swap scenes A (go) and B (back) are restored in the merged deck (53 slides). Only scene C was dropped. The "facilitators call the swap" wording stays. build_deck.py no longer removes the scenes.

## Sprint 1 and sticker signal (frontend)
- Sprint 1 slide 5 (the method slide) dropped; Sprint 1 now has 7 slides, the merged deck 52.
- Reference slide loop is now Build, Test, Fix (was Build, Test, Check).
- Check-in slide: one window, "Break until 11:15", three steps (Show it, Get your sticker, Break); the 10/5/5 split moved to the notes. The early-finisher rule is optional and is not on the slide.
- Sticker signal added to the wrapper: top-right badge, ?id= / ?join links, ?mock=1 preview, config line COLAB_SIGNAL (empty = off). Backend is built separately; see Backend_prompt_sticker_signal.md. Backup: Sprint1_part_review.before-signal.html.

## Form visibility (Opening, Sprint 2, Sprint 3)
- Every long text box (and the tester typed-message and new-feature fields) scrolls, can be dragged taller up to 9em, and has an expand button that opens a large editor (live-synced to the original box and saved as before).
- Add-more-boxes ("+") postponed: the larger boxes are the workaround for now.
- Backups: *_part_review.before-formview.html in Review notes.

## Labels and rail
- Every top-left label is now "Section · Part" with the section matching the rail (Opening, Sprint 1, Sprint 2, Sprint 3, Present); no time in the label.
- Opening case slides say "Case n of 6"; Lunch has a label; "Closing · Awards · placeholder" is now "Present · Awards"; the visible "Placeholder" line on the Voting slide is removed.
- Label size unified (.85em) and the centred slides (choose, peer test, lunch, build, arena, voting) now carry the label top-left, aligned with the heading.
- The rail now names each station in small vertical text beside its dot (current one highlighted) on every slide where it showed only dots.
- Backups: *_part_review.before-labels.html. Open: rail name of the last station (see chat).
- Last rail station is named "Present" everywhere (the Opening journey slide said "Presentations & closing").

## Facilitator console
- New file facilitator.html (login facilNNN + code 0000, list with dashboard tiles and filters, learner detail with all forms, big sticker buttons, (i) help, phone and laptop). Preview mode with sample learners when no API is set.
- Deck: learner IDs are now colab001 to colab999; the deck sends saved forms to the server (POST /sync) when they change; mock stickers are per ID so deck and console can be tried together in one browser (?mock=1).
- Rules for the backend AI: Backend_facilitator_rules.md.

- Facilitator console: "Needs help" tab removed (five boxes: All joined, Red, Yellow, Green, Not checked). Suggested backend plan written: Backend_implementation_plan_SUGGESTION.md.

- Handoff written: ../HANDOFF_START_HERE.md (what changed, what is left for backend and deployment, free-tier load estimate and ways to cut it).

## Design kit
- New brand-neutral kit: Claude Output/blueprint-kit/ (DESIGN_RULES.md, SKILL.md, README.md, starter/starter-deck.html, reference/Blueprint_Style_Guide.html, tools/check_deck.py, examples/, optional/) zipped as Claude Output/Blueprint_Design_Kit.zip. Old visual kit moved to Review notes/old/CoLab_Design_Kit.v1.html. Starter passes the checker with 0 errors and 0 warnings.

- Added blueprint-kit/components/ (6 scenes as working mini-decks + README); rules, skill and README updated; zip rebuilt.
