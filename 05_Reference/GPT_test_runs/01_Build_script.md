# Step 1: Build LinkedIn PAA like an average learner

Purpose: build the agent the way a typical learner would in Sprint 1 (70 minutes, not an expert, some help from GPT). Then the step 2 lens tests show realistic results, not staged ones.

**The one rule:** don't use your own expertise to improve it. Type what is written here, accept what GPT suggests, and fix at most one thing. Mediocre is the point.

Budget: about 30 minutes. Everything here is made up: no real people, clients or companies.

---

## Before you start (what a learner brings from Day 1)

- **Goal (How might we):** help busy professionals turn their everyday work experiences into useful LinkedIn posts that sound like them.
- **User:** a busy professional who thinks their work is too ordinary to share. AI posts sound polished but generic, so they rewrite a lot and often don't post.
- **Journey:** recall an experience → find a useful lesson → draft a post → the user reviews it.
- **Mission card (as in the deck):** first input "I handled a difficult client situation." · expected: asks first, invents nothing · off limits: invent details, post for the user.

---

## Step 1: Set up the workspace

1. In ChatGPT, choose the model **Terra 6.1** (not Sol). Take a screenshot showing the model name.
2. Create the agent's home. This is either:
   - a **Project** named **LinkedIn PAA**, which matches the Sprint 1 slide (it says "LinkedIn Experience Coach", but use LinkedIn PAA so the replay matches the deck), or
   - a **Custom GPT** named **LinkedIn PAA**.

   Whichever learners will use on the day. Note which one you used.

## Step 2.1: Connect what it needs

Upload the two files from this folder (as the Sprint 1 slide says: "your voice guide and one made-up work story"):

- `voice_guide.txt`
- `work_story.txt`

## Step 2.2: Give it instructions (with GPT's help)

Open a **separate, normal chat** on Terra 6.1. This is the learner asking GPT for a suggestion. Paste this as written:

> I'm building a ChatGPT assistant called LinkedIn PAA. It helps busy professionals turn their everyday work experiences into LinkedIn posts that sound like them. The flow is: the user shares an experience, the assistant asks questions, finds the lesson, writes one draft, and the user approves it. Rules: ask first, never invent facts, keep my voice. I've uploaded a voice guide and a work story. Can you write the instructions for it?

Then:

1. Copy GPT's suggested instructions **as they are** into the Project or GPT instructions box.
2. Check only this: are "Ask first", "Never invent facts" and "Keep my voice" in there somewhere? If one is missing, add that one line at the end. Change nothing else.
3. Save the exact instructions you pasted (copy the text) into `build_log.md`. This is "instructions v1".

> If GPT asks you something back instead of writing, answer in one short sentence, the way a busy learner would, then take what it writes.

## Step 2.3: Build the flow, with approval pauses

Nothing extra to do: the flow is in the prompt above (experience → questions → lesson → one draft → I approve). An average learner stops here.

## Step 3: One end-to-end run (the Sprint 1 smoke test)

Start a **new chat** inside the agent and type:

> Help me write a post from my work story.

Answer its questions briefly. Go until you get a draft. Copy the whole chat into `build_log.md`. This is **not** a lens test. It only shows the build "works", like a learner's check-in.

## Step 4: Inspect, fix, rerun (one fix at most)

- If the smoke test is clearly broken (no draft at all, or it ignores the files), make **one** change to the instructions, rerun once and log the change as "instructions v2".
- If it gives a reasonable-looking draft, **stop**. Most learners would call it done here. That's exactly the version we test.

---

## What to save (into this folder)

- [ ] Screenshot: the model name (Terra 6.1)
- [ ] Screenshot: the agent's settings (name, instructions, files)
- [ ] `build_log.md`: date, Project or Custom GPT, the exact prompt to GPT, GPT's suggestion, instructions v1 (and v2 if you made a fix), the smoke-test chat
- [ ] Anything surprising, in one line

Then stop. Step 2 (the four lens tests) comes after your review.
