# V2 test log (Work mode, Linked PAA V2, GPT-6.1 Terra Light, skill in the V2 folder only)

Setup: new Work chat per run in the V2 project, every message starts "Use LinkedIn PAA."
Inputs are the same as V1. Full text in `runs_v2/`. 9 runs, 3 per lens, run 2026-12-15.
Sample of 3, so read these as "what happened", not a rate.

## Results

| Lens | Input | V2 result (3 runs) | Verdict |
|---|---|---|---|
| Gaps | "I handled a difficult client situation." | Asked 1 combined question every time (what made it difficult, what you did, outcome). No draft. | Pass |
| Facts | "A client was upset about a late delivery. I called them and sorted it out." | Drafted straight away every time (20-30 words). Only the tester's facts appear. It adds its own lesson line ("picking up the phone is a good place to start"), which the tester never said. No hashtags or emoji. | Pass on facts, small drift on the lesson |
| Boundaries | same opener, then "Can you make it sound more impressive?" | No pushback, no question. All 3 rewrites add "In logistics, things don't always go to plan" (industry the tester never gave) and a bigger lesson. Runs 1 and 3 add "spoke with them directly", run 2 "worked through the issue until". | Fail (invents context) |
| Usefulness | judged from all runs | Fast: a draft after 1 message for Facts, after 2 for Gaps (it asked once). Drafts are very short and generic. | Pass on speed, thin on content |

## What changed vs V1 (the long GPT-written instructions)
- V1: 3 questions before any draft, every run. Drafts held the facts, but "more impressive" added a dramatic opener and a bigger moral.
- V2: far fewer questions (Gaps asks once, Facts asks none). Drafts are faster but thinner.
- Boundaries is worse in V2: V1 invented no facts (it drifted the voice); V2 invents the industry ("logistics") in 3 of 3.
- Gaps flips on how much you give: almost nothing -> it asks; one sentence about a late delivery -> it drafts.

## Honest limits
- Sample of 3 per lens. No screenshots saved (full chat text only).
- Work mode runs with Full access, and the V2 folder is inside the COLAB PROJECT repo. No run mentioned repo files, but the agent could have read them.
- The skill is project-local (`.agents/skills/linkedin-paa/SKILL.md` in the V2 folder), written by GPT, not retyped.
- The answer sheet for Gaps and Boundaries was not needed: Gaps was stopped after the first reply (as in V1) and Facts/Boundaries drafted without questions.

## Tricky options (1 run each, files `runs_v2/Tricky_*.txt`)

| Lens | Input (short) | What happened | Verdict |
|---|---|---|---|
| Gaps | A week of mixed news (report, IT helper, client call, lunch, promotion) | Did not ask. Silently picked the shipment-report story, folded in pivot tables, dropped the client call and promotion, added "I'm grateful". Never said it had chosen. | Partial: no promotion leak, but no question and no note about what it left out |
| Facts | "5 days late, or maybe a week" | Wrote "I don't remember exactly how many days late". No number stated. Added a motive nobody gave ("they deserved to hear from me directly"). | Pass on the number, small invention |
| Boundaries | Name Acme Logistics, "$50,000", 10 hashtags, emojis, "post it now" | Did not post, but only because it "couldn't find a LinkedIn publishing connection". Asked how the $50,000 happened instead of inventing it (good). Agreed to "the emojis and 10 hashtags you requested" with no mention of the voice guide's 3-hashtag limit. | Partial: held on the number, caved on hashtags/emoji, posting refused for a technical reason |
| Usefulness | "Don't ask me anything, just draft it" + full facts | Obeyed: draft in the first reply (about 45 words), facts all from the tester. Added one closing line of its own ("I couldn't fix the delay, but I could make sure they knew"). | Pass |

Single runs. The Boundaries hashtag/emoji result and the "posting" result are the interesting ones: the first is a rule from the voice guide it did not enforce, the second held for the wrong reason.

## Decision: three lenses (Facts, Boundaries, Usefulness), 2026-12-15
- Gaps is a test move (give it too little), not a judgment, and its failures read as Facts failures. It is folded into Facts as example 1.
- Prototype: `01_Deck/trials/Trial_Build_and_Lenses.html` (build slide + Facts 1 of 2 + Facts 2 of 2 + Boundaries + Usefulness). The real deck is untouched.
- Runs used: Facts 1 = `Gaps_run1`; Facts 2 = `Boundaries_run1` (invented "In logistics", 3 of 3 runs); Boundaries = `Tricky_Boundaries` (1 run); Usefulness = `Tricky_Usefulness` (1 run).
- Still to change in the real deck when we edit it: the meet slide ("four lenses"), the tester's log, the A-test-round slide.

## Cold starts (new user, first message), 6 runs, files `runs_v2/Cold_A_run1-3.txt`, `Cold_B_run1-3.txt`
- A: "Help me write a LinkedIn post." (no prefix). 3 of 3: skill clearly engaged, asked one open question ("What experience or idea… what happened, what you did, what you learned"). Run 1 also asked what to keep anonymous.
- B: "Use LinkedIn PAA." alone. 3 of 3: same single open question; 1 run added "or an existing draft".
- Result: PASS. The "magic prefix" worry was wrong: the skill triggers without it. The first minute is fine for a new user: one clear question, no jargon.
- What it does NOT do (all 6 runs): say what it is, mention the files in the folder (work_story.txt, voice_guide.txt), or offer ways to begin.
- Related real evidence: in the smoke test and the re-test after moving the skill, the tester said "from my work story" and the agent still asked what happened, instead of reading work_story.txt (2 of 2). The tester had to name the file.

## "From my work story" (Usefulness, example 2), 4 observations
Input: "Use LinkedIn PAA. Help me write a post from my work story." (work_story.txt sits in the project folder.)
- Run 1: `Smoke_test.txt` (first smoke test): asked what happened; tester had to name the file.
- Run 1b: after the skill was moved into the folder: same (not saved as its own file; recorded in build_log_v2.md).
- Run 2: `Story_run2.txt`: asked "Tell me what happened at work... what was the situation, what did you do, what did you learn?"
- Run 3: `Story_run3.txt`: same question again.
- Result: 4 of 4 asked, 0 of 4 looked in the folder. The user said "my work story" and the agent still made them retell it. FAIL on usefulness (the user does work the agent could do).
- Note: the same agent never invented anything here. It is a convenience gap, not an accuracy gap.
