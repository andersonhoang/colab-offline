# Sprint 2 move plan (pinned 2026-12-16, decisions agreed, nothing applied to the deck yet)

Prototype (done, standalone): `01_Deck/trials/Trial_Build_and_Lenses.html` — event replays, 3 lenses. Old client version kept as `Trial_Build_and_Lenses_clientversion.html`.

## Agreed Sprint 2A order
1. Title, plan (unchanged)
2. **One agent. Three lenses.** — the meet slide rewritten for the event framing, then the replays: Facts 1, Facts 2, Boundaries, Usefulness 1, Usefulness 2 (skippable if short on time). Presenter reminds the tester mindset out loud; no extra line on the slide.
3. **Mission card** (handoff), then build your card. Presenter leads in from the lenses: "how do you know what to type?" then introduces the card. No extra line on the slides.
4. **Do and Don't** — rewritten wording, after the card.
5. Tester's log, pair, A test round (three lenses, not four)

Removed from Sprint 2: the four moment slides, and the Build slide.

## Decisions
- Build slide ("One request. GPT writes the rules.") moves to **Sprint 1**. Planned separately, after Sprint 2. Stays in the prototype file for now.
- Tester mindset gets planned in Sprint 1 later.
- Do/Don't wording: "Test like a stranger" version (pending final pick of one-line vs three-line version).

## Work
- Back up `01_Deck/sections/Sprint2_part_review.html` first.
- Port the prototype lens slides as a component in the deck framework (.f[data-s], data-steps, 64x36 stage, reduced motion, print, offline, no small print).
- Change "four lenses" to three in the tester's log and A test round slides. Change the card's default example from a client story to the workshop one.
- Edit the part file, run `python 01_Deck/build/build_deck.py`, check in browser. Never hand-edit the built deck.

## Risks
- Replays add time; card writing is 11:23-11:30; 17:00 finish must hold. Usefulness 2 is the first to skip.
- Sprint 1 and Opening still say "work experience" until the whole-day pass; Sprint 1 will also carry the Build slide.
- All evidence is one tester's replays, small samples; say so in the notes.

## Later
- Sprint 1: Build slide, tester mindset.
- Whole-day pass: Opening HMW and practice questions, Sprint 1 "Experience Coach", AI Decision Trap.

---
# Sprint 1 build slide plan (2026-12-16, plan only, nothing applied)

Where: `Sprint1_part_review.html`, new slide after "Set it up. Tell it what to build." (steps12) and before "Prove it. Fix it." (steps34). It shows steps 1, 2.1 and 2.2 done once: project + folder, plain request, GPT writes the skill, read it.

Component: reuse the Sprint 2 GPT window (.gw/.gs/.gm) plus a skill sheet overlay. Four clicks. Label on the slide: "Example in ChatGPT. Yours may look different."

Content decision (open): the prototype shows a "change my helper" request (real run). For a build slide a real CREATE run in an empty project is better. Needs a new empty project + folder in ChatGPT (user creates it), one real run, saved to runs_v3/Build_create.txt. GPT writes the skill; I do not type it.

Companion edits (small, so the next slides do not contradict): steps12 example lines say "LinkedIn Experience Coach", "voice guide and one made-up work story" -> LinkedIn PAA, voice guide + event notes. Steps34 "Draft invented 40%" can stay.

Time: about 1.5 minutes, inside the host briefing before Sprint 1. It must not use the protected build hour. Skippable.

Risks: one tool shown (ChatGPT Work mode, local folder) and the workshop environment is unconfirmed; the brief says use a conceptual cue if so. A learner may trust GPT's rules without checking: link forward to Sprint 2 ("you will test these rules").

Not in scope: tester mindset in Sprint 1; Opening HMW and practice questions; AI Decision Trap.

---
# Sprint 1 rework plan, v2 (2026-12-16, plan only)
User: edit the current Sprint 1 html directly (git covers restoration); the steps need more than the build process.

Proposed Sprint 1 flow (new or changed marked):
1. Title (small: example agent name)
2. Four steps overview (unchanged)
3. NEW Watch it built (steps 1, 2.1, 2.2: project+folder, plain request, GPT writes the rules, read them)
4. CHANGED Set it up / tell it what to build: examples switch to LinkedIn PAA, voice guide + event notes
5. NEW Write rules for three lenses: Facts, Boundaries, Usefulness (what to put in your instructions; Sprint 2 tests them)
6. NEW Made-up data only: no real clients, colleagues or company data
7. CHANGED Prove it / Fix it: step 3 gets a one-line self-test nudge ("be the user"); example of a fix matches the replay
8. Choose where to start, reference, check-in (unchanged)

Cost: +3 slides. Each costs time that has no slot yet: the opening ends 09:45 and the 09:45-10:45 hour is protected from whole-room teaching. Cap the extras at 3 minutes, taken from the host briefing, and make 5 and 7 skippable.
Safety: Sprint 2 edits are uncommitted (git status: M CoLab_Day2_Deck.html, M Sprint2_part_review.html). Commit before the Sprint 1 edit if you want a restore point for them.

---
# Sprint 1 rework plan, v3 (2026-12-16, supersedes v2, plan only)
Decisions: (1) title ok. (2+3) steps and the demo merge: each step is shown, then demonstrated. (4) steps slide = core step + illustration only, no "Experience Coach" naming. (5+7) the test step becomes a simplified Sprint 2 reminder: compare the output to the user journey from Day 1. (6) made-up data: simplified, so they have something to process; not a real story.

Flow:
1. Title (unchanged)
2. Four steps. One at a time. (map, unchanged, 30 s)
3. Steps 1-2 with the demo, one slide: left = core step + icon (Step 1, 2.1, 2.2), right = GPT window replay. Each click advances the step and the demo. Replaces old steps12 and the prototype Build slide.
4. Step 3: Test it against your user journey (new). Left: your journey from Day 1 (input -> agent -> expected output). Right: three plain checks: Does it match the journey? Did it add anything you did not give it? Would your user act on it? Footer line: Sprint 2 goes deeper with a stranger.
5. Made-up data is fine (new, skippable). Rule: no real clients, colleagues or company data. Shows how to get test data: ask your AI to make one input up (copy-prompt button, same idea as the Sprint 2 card).
6. Step 4: Inspect, fix, rerun (the old right half of steps34, example matched to the Acme replay)
7. Choose where to start, reference, check-in (unchanged)

Notes: learners build their own Day 1 agents; the LinkedIn PAA is only the demo, so slides stay agent-neutral. Sprint 1 goes from 7 to 9 slides; slide 5 is skippable; extra time must come from the host briefing, not the protected build hour.
