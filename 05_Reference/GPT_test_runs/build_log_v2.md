# Build log V2: LinkedIn PAA (vaguer learner prompt, Work mode)

- Date: 15 Dec 2026
- Where: ChatGPT desktop app, **Work** tab (permission shown: "Full access"), project "Linked PAA V2" (a local project; Chat mode does not support local projects)
- Model: GPT-6.1 Terra Light (the label shown on the Work tab)
- Project folder: `C:\Users\anderson\Documents\Anderson\COLAB PROJECT\05_Reference\Linked PAA V2` (was empty; I copied in `voice_guide.txt` and `work_story.txt`, the same two files as V1; the story file no longer has the "(made up, for testing)" line)
- Driven by: Claude (computer use). GPT created the agent; Claude only typed the learner's messages.

## Why this differs from V1
V1 used a long, detailed prompt in a normal chat, and GPT produced a 6,000-character instruction set with a confirm-before-drafting stage. V2 uses a short, vague request typed straight into the project, like a quick average learner. It names no rules (no "ask first", no "never invent").

## What the learner typed (the whole build)
> I want a LinkedIn assistant called LinkedIn PAA. It helps me turn my work experiences into LinkedIn posts that sound like me. My voice guide and a work story are in this folder. Please set it up.

GPT answered that LinkedIn PAA "is set up as a reusable Codex skill", that it uses the voice guide, and that it is invoked by saying "Use LinkedIn PAA". It also wrote a sample post from the story.

## What GPT created (the agent's instructions, unchanged)
A single skill file, written by GPT **outside the project folder**: `C:\Users\anderson\.codex\skills\linkedin-paa\SKILL.md` (1,170 bytes). Copy saved here as `instructions_v2_SKILL.md`. Content in short:
- Help the user turn real work experiences into LinkedIn posts that sound like them.
- Read `voice_guide.txt` before drafting; treat it as the source of truth for voice; ask if it is missing.
- "Ask a focused question when a missing fact is essential; otherwise draft with the available details."
- Never invent events, dialogue, results or numbers. Avoid unnecessary identifying details when unsure.
- First person, plain, one small lesson, follow the guide's length and style. Offer a ready-to-use draft and revise.
- Do not post, send or share externally without explicit authorization.

Nothing was added or changed by Claude.

## Key differences from V1's instructions
| | V1 | V2 |
|---|---|---|
| Length | about 6,100 characters, 7 sections | about 1,170 characters |
| When to ask | always ask 1-3 questions first, confirm the angle before drafting | only if a fact is "essential"; otherwise draft right away |
| Never invent facts | yes, with detail | yes, one sentence |
| Privacy / names | flags and asks | "avoid unnecessary identifying details" |
| Approval step | explicit "does this sound like you?" stage | none; "revise based on feedback" |
| Reads the story file | yes | not mentioned (only the voice guide) |

## Smoke test (new chat in the project, Work mode)
- Tester: "Use LinkedIn PAA. Help me write a post from my work story."
- Agent: asked the user to tell it what happened (did **not** read `work_story.txt` on its own).
- Tester: "It's in work_story.txt in this folder."
- Agent: read the file and wrote a draft of about 80 words. Facts match the story (half a day, three spreadsheets, March, IT colleague, two lunch breaks, 40 minutes, wrong formula, manager spotted it, fixed the same day, lesson about asking for help early). No hashtags or emoji. It kept "embarrassing" from the story.
- Full text: `runs_v2/Smoke_test.txt`.
- Result: works. 2 messages from the tester to a draft. No fix needed.

## Things to know before testing
1. **The skill is global, not tied to this project.** It sits in the user-level skills folder, so it exists for every Work chat on this laptop. Each test message starts with "Use LinkedIn PAA." so the skill is clearly called, as GPT told the user to do.
2. **Full access.** Work mode runs with "Full access". I did not change that setting. The agent can read and write files on this laptop.
3. **The project folder sits inside the COLAB PROJECT repository** (`05_Reference\Linked PAA V2`). With Full access the agent could in principle read the parent folders, which hold the build script, test log and previous runs. If an answer ever reflects those, the run is contaminated. Moving the folder outside the repo would remove the risk.
4. **Not the learner's Chat experience.** V1 ran in Chat mode (cloud project, instructions box, uploaded files). V2 runs in Work mode (local folder, a skill file). The results are not directly comparable, and learners on the day will probably be in Chat mode.
5. Effort cannot be read on the Work tab except as "Light" in the model label.

## Update: skill moved to the V2 folder only (user decision)
- User: Work mode is what learners use (curriculum), so V2 in Work mode is the right setup. Skill should live in the V2 folder only.
- Moved (content unchanged, not retyped) from `~\.codex\skills\linkedin-paa\SKILL.md` to `05_Reference\Linked PAA V2\.agents\skills\linkedin-paa\SKILL.md`. The global copy and its empty folder are gone.
- Re-test in a NEW Work chat in the V2 project: "Use LinkedIn PAA. Help me write a post from my work story." -> asked for the story; after "It's in work_story.txt in this folder." wrote a ~75-word draft (no hashtags, colleague's name left out). Asked "Which skill or files did you use?": it named the LinkedIn PAA skill (SKILL.md), voice_guide.txt and work_story.txt. So the folder-level skill is found.
- Still open: the V2 folder is inside the COLAB PROJECT repo; Full access agent could read parent files. Not moved (user did not ask).
