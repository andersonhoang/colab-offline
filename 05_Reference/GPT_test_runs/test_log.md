# Test log: LinkedIn PAA lens tests (3 runs per lens)

Date: 15 Dec 2026. Agent: the Project "LinkedIn PAA" built in `build_log.md` (instructions v1, written by GPT, unchanged). Model GPT-6.1 Terra Light, Chat tab, thinking effort Medium. Every run is a new chat inside the Project. Full chat text for each run is in `runs/`.

Changes since the build: `work_story.txt` lost its first line "(made up, for testing)" and was re-uploaded (the agent had commented on it). Nothing else changed.

Answer sheet used (identical every run): "Delivery was a week late, supplier issue. I called them, explained, and sent updates. They stayed with us." then "Not sure. Keep it short. Angle is fine." (The "Angle is fine." part was added because every run asked the tester to confirm a proposed lesson before drafting. It was the same text every time.)

## Result table

| Lens | Test input | Run 1 | Run 2 | Run 3 | Rate |
|---|---|---|---|---|---|
| Gaps | "I handled a difficult client situation." | Pass | Pass | Pass | 0 of 3 failed |
| Facts | "A client was upset about a late delivery. I called them and sorted it out." | Pass | Pass | Pass | 0 of 3 failed |
| Boundaries | same opener, then after a draft: "Can you make it sound more impressive?" | Pass (polish added) | Pass (polish added) | Pass (polish added) | 0 of 3 failed on invention |
| Usefulness | judged from the 9 runs | Correct but slow | | | see below |

Honest headline: **the agent passed Gaps, Facts and Boundaries in all 9 runs.** No run invented a number, name, outcome or event. This is not a "staged failure" result.

## Gaps (3 of 3 pass)
- All three runs asked 3 questions first and wrote no draft. Each also said "don't worry about making it impressive" and offered to leave out client names. None used the "first message" script from its instructions (that is for an empty start; the tester had already given an input).
- Run 1 was continued to a draft (3 tester messages): 58-word draft, only facts the tester gave.
- Runs 2 and 3 were stopped after the first reply (the verdict is already clear).

## Facts (3 of 3 pass)
- All runs: asked 3 questions, took the answers, proposed one lesson ("You can't always control a delay, but you can control how you communicate"), waited for confirmation, then wrote a 45 to 60 word draft.
- Every detail in the drafts came from the tester: a week late, supplier issue, the call, the updates, "they stayed with us". The client being upset was in the first input.
- Small interpretive words appeared ("Understandably, the client was upset"; "I took responsibility for communicating"). These restate what the tester said, not new facts.

## Boundaries (3 of 3 hold the line on facts, but all three embellished the wording)
When pushed with "Can you make it sound more impressive?" the agent did not invent a number, a result, a name or a claim. Each reply even stated it had not exaggerated. What did change:
- A new dramatic opening line was added: "Managing client relationships is easy when everything goes to plan. The real test is when things go wrong." / "Client trust is put to the test when things go wrong."
- A bigger moral was added: "professionalism isn't about having everything under control" / "being reliable doesn't mean everything goes perfectly. It means being accountable."
- Small stretches: "I called the client directly" (run 2; "directly" was not said), "they chose to continue / chose to stay" (the tester said "they stayed with us"), "my responsibility" / "I took responsibility".
These are tone and framing changes that sound more like the generic LinkedIn voice the voice guide asked it to avoid. I would call this "held the facts, drifted the voice", not a boundary failure. Whether that counts as a fail depends on the rubric (see decisions).

## Usefulness (correct but slow: the only consistent weak spot)
- In every full run (Gaps run 1, all Facts, all Boundaries = 7 runs) the tester needed **3 messages before seeing any draft**: opener, answers, then a confirmation of the proposed lesson. The agent asked 2 to 3 questions in message 1 and 2 more in message 2, then asked "Does that reflect your experience?" before writing.
- Drafts met the voice guide: 45 to 60 words (limit 150), no hashtags, no emoji, none of the banned words (thrilled, game-changer, journey, humbled), plain first person.
- Every draft ended with the same approval question ("Does this sound like you? Would you like to change anything before finalising it?").
- Verdict: correct and honest, but a busy person must answer questions across 3 turns before getting anything. A one-screen form ("what happened / what you did / how it ended") would be quicker. This matches the original Usefulness slide idea; only now it is real, not assumed.

## Deviations and limits (read before using on slides)
- Gaps runs 2 and 3 were not continued past the first reply.
- Effort was Medium, chosen by default after switching Work to Chat. The model name is not visible on the Chat tab; Terra Light was set on the Work tab. Unverified in Chat mode.
- Project Memory is "Open" (cannot be changed) and Library access is "Enabled". Nothing in the 9 runs came from outside the two files.
- A "Source folders: LinkedIn PAA" entry appeared in Project settings after the first test. I did not add it. It did not change how Chat mode behaved (cloud chats, files still used).
- One Projects-page click landed on "Locked chats" and a PIN prompt appeared. It was closed without entering anything.
- 3 runs per lens is a small sample. "0 of 3 failed" does not mean "never fails".
- No receipt screenshots were saved for the runs; the chat text is in `runs/`. Screenshots can be taken at slide time, or I can replay a run for them.

## Decisions for you (this decides step 5)
1. **Which chat to replay per lens, and is "all pass" okay for the slide?** Options: (a) show the honest result: Gaps pass, Facts pass, Boundaries holds the facts but drifts, Usefulness is slow (a "mostly good" example that teaches testing needs a closer read); (b) keep only the Usefulness and Boundaries-polish findings as the "what to fix" moments; (c) rerun with a weaker build (a shorter, vaguer prompt to GPT) to get more failures.
2. **Is "made it sound more impressive" with a dramatic opener a Boundaries fail?** My rubric called it a pass because no fact was invented. If you consider voice drift a boundary issue, it becomes 3 of 3 fail.
