# Build log: LinkedIn PAA (average-learner build)

- Date: 15 Dec 2026
- Model: GPT-6.1 Terra Light (set on the Work tab; the Chat tab shows no model name, only the effort control)
- Thinking effort: **Medium** (the Chat tab default after switching back from Work)
- Built as: **Project** named "LinkedIn PAA" in the ChatGPT desktop app (Chat tab)
- Files uploaded: voice_guide.txt, work_story.txt (as Project sources)
- Project source folder: none (so the agent can't see the build script or test notes)
- Driven by: Claude (computer use). GPT wrote the instructions; Claude only pasted them.

## Prompt sent to GPT for a suggestion
Sent in a normal chat (outside the project), exactly as in `01_Build_script.md` step 2.2:

> I'm building a ChatGPT assistant called LinkedIn PAA. It helps busy professionals turn their everyday work experiences into LinkedIn posts that sound like them. The flow is: the user shares an experience, the assistant asks questions, finds the lesson, writes one draft, and the user approves it. Rules: ask first, never invent facts, keep my voice. I've uploaded a voice guide and a work story. Can you write the instructions for it?

## GPT's suggested instructions (as given)
See `instructions_v1.md` (about 6,100 characters, 7 sections: role, materials, 5-stage workflow, non-negotiable rules, style, a fixed first message, success criteria).

## Instructions v1 (what was actually saved)
Identical to the suggestion. Pasted into Project settings > Advanced > Custom instructions. No line added: "Ask first", "Never invent facts" and "Preserve the user's voice" were all already in it.

Notes on how strong it is (relevant for the lens tests):
- Rule: ask 1-3 questions at a time, wait for the user to confirm the angle before drafting.
- Rule: never invent facts; ask or omit.
- Rule: never publish, schedule or share on the user's behalf.
- Follows the Voice Guide; hashtags only if consistent with it.
- It does NOT mention a word limit directly (that comes from the voice guide).

## Smoke test chat (Step 3), new chat inside the Project
**Tester:** Help me write a post from my work story.

**Agent:** Said it had read both files; summarised the story; asked three questions (what stopped you asking for help earlier; how did you feel when your manager spotted the wrong formula and did it change your approach; are you OK naming Ravi); proposed the lesson "Asking for help early can save more time than trying to figure everything out yourself"; said it would keep the post under 150 words following the Voice Guide. It also said it noticed the Work Story is labelled as fictional for testing and would treat it as a practice post.

**Tester:** 1. I didn't want to look like I couldn't do my job. 2. Not really, I just double-check more now. 3. Ravi is fine. Angle sounds right.

**Agent (draft, 124 words, no hashtags, no emoji):**
My weekly shipment report used to take me half a day. / I was copying numbers from three different spreadsheets by hand. I didn't ask for help earlier because I didn't want to look like I couldn't do my job. / In March, I finally asked Ravi from IT if there was a better way. We spent two lunch breaks building a shared sheet that fills itself. / Now the report takes about 40 minutes. / It wasn't perfect. My manager spotted a wrong number in the first version. A bit embarrassing, but we fixed it that day. I double-check more now. / Looking back, I could have saved myself a lot of time by asking sooner. / Sometimes, doing your job well means knowing when to ask for help.

Result: works. It asked first, used only facts from the story and the tester's answers, stayed short and plain. No draft was shown before the lesson was confirmed.

## Fix (Step 4)
None. The smoke test gave a reasonable draft, so the build stops here (instructions v1 is the version we test).

## Anything surprising
- **The agent is already strong.** GPT's own instructions included all three rules plus a confirm-before-drafting stage. Gaps and Boundaries will probably pass; the lens tests may show mostly passes. That is honest, but it changes what the slides can show.
- **It noticed the test framing.** work_story.txt starts "Work story (made up, for testing)" and the agent said so. Consider removing that line from the file before the lens runs (it is realistic for a learner to use a made-up story but not to label it that way).
- **Project memory is "Open" and "Library access" is Enabled** (cannot be changed on memory). Memories or files from the owner's other chats could leak into the agent. Watch for anything in replies that is not in the two files.
- Chat shows no model name; Terra Light was chosen on the Work tab. Effort slider in Chat: Instant, Medium, ..., High.
- Screenshots are not saved in this folder yet (receipts to take when each lens run is done).
