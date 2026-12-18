# Sprint 1 — Make It Work: slide-building brief

## Purpose

Create animated slides that introduce the practical build actions for Sprint 1. Goal: build and test the first working Personal AI Assistant (PAA), implementing the design already developed on Day 1.

This file is a handoff for a slide-building agent. It does not request publication or changes to the existing deck or timeline by itself.

## Agreed scope

- Leave the 09:00–09:45 opening unchanged.
- Protect 09:45–10:45 for building, including incremental testing and refinement. Do not insert whole-room teaching or a halfway host announcement into that hour.
- Protect 10:45–11:00 for checking only. Building stops. Running the PAA to demonstrate evidence is part of checking; editing or fixing it is not.
- The host introduces the build actions before Sprint 1 starts. The exact briefing slot and duration remain unresolved: do not silently take time from the opening or protected build hour, or shift the schedule.
- Table facilitators actively support learners throughout building and execute the final check-in. The host announces and briefly frames the check-in.
- Preserve the 17:00 finish.

## Teaching approach

Day 1 already established the PAA's goal, user need, intended tasks and design. Do not reopen those decisions or add a “define your assistant” section. Translate the existing design into implementation actions. Do not assume learners already have finished instruction text or a skill file: they may need to turn their Day 1 design notes into operational instructions during building.

Show the nine actions below. Use visual cues to recall Day 1 hands-on practice rather than teaching every interface click or supplying complete prompts. Learners decide which actions apply and where to start.

Use this short interaction as actions appear:

> Already done, needed now, or not needed for your first working version?

For a consequential setup choice, briefly ask “Why?” to check understanding. Treat the answer as evidence of their reasoning, not proof that they can execute the step. Avoid asking for nine lengthy explanations from every learner.

Ask learners to identify their own next action. Group responses do not establish that every individual is ready. Facilitators check individual gaps and provide targeted execution help.

## Build actions and visual cues

| # | Action label | Participant action | Suggested visual cue |
|---|---|---|---|
| 1 | Create your Project | Create a dedicated workspace for the PAA's chats, instructions and relevant files, or use the one already prepared. | Familiar Project header from Day 1. |
| 2 | Connect your working folder, if needed | Set up access to input files and a place for outputs where the chosen environment supports it. | Input folder and output folder. |
| 3 | Connect required tools | Connect only the tools required for the first scenario, such as Gmail, Drive or Calendar. | Relevant tool icons. |
| 4 | Add instructions or skills from your Day 1 design | Write or adapt operational instructions from the agreed design and put them into the working environment. Implement the planned responsibilities and boundaries. Use a skill only where appropriate and supported. | Instruction document entering the workspace. |
| 5 | Configure your data sources | Configure access to the intended sources and implement the agreed data-selection approach. | Source files connected to the PAA. |
| 6 | Implement your core workflow | Implement the planned sequence from user input through actions to the expected output. | Input moving through actions to an output. |
| 7 | Implement approval checkpoints | Put the agreed human approval pauses into the workflow before relevant actions. | A pause or approval hand before an action. |
| 8 | Run an end-to-end test | Run the core task with a realistic example and inspect whether it completes. | One example travelling through the full workflow. |
| 9 | Inspect, fix and rerun | Compare actual and expected results, fix the relevant instructions or implementation, and test again. | Actual output beside expected output, followed by a rerun. |

These are reference actions, not nine compulsory consecutive tasks. Setup actions may already be complete or unnecessary. All learners still need to implement a core scenario and test it; “not needed” is not a way to skip those outcomes. Refinement depends on the test result. Encourage testing as soon as a small capability works, rather than postponing every test until action 8.

Distinguish action 3 from action 5: connecting a tool makes a service available; configuring a data source identifies the relevant mailbox, folder, file or other information within that service. Do not imply that every action requires a separate setup screen.

Implement approval checkpoints before testing actions that require approval, even though approval appears later in the numbered reference list. Do not demonstrate a consequential action first and add the approval pause afterwards.

Do not depict local-folder access or a specific connection as universally available. Validate the actual workshop environment before producing interface-specific instructions. Use a conceptual cue if the environment is unconfirmed.

## Slide sequence

The following are presentation beats, not a fixed requirement for five slides. Combine or split them to keep text readable and the briefing concise. The overview and final build reference can reuse the same visual instead of introducing two dense copies of the checklist.

### 1. Sprint 1 — Make It Work

- State the goal: “Build and test your first working PAA.”
- Briefly remind learners to implement their Day 1 design.
- Show a simple overview of the nine build actions. Avoid grouping any actions under “Define.”
- Make clear that learners use only the actions their first scenario requires.

### 2. Build actions: interactive reveal

- Reveal each action with its visual cue and a short action statement.
- Use presenter-controlled reveals so the host can pause for the interaction.
- Animate the appearance of the action and its cue, not the clicks or exact execution of the task. Keep choices learner-owned; do not automatically mark a universal route as correct.
- Keep previous action labels visible where legible. Split across slides if needed to avoid small text or crowding.
- Ask the “Already done / needed now / not needed” question, without turning each action into a mini-lecture.
- Do not ask learners to redefine the goal, user, tasks, features or requirements.

### 3. Your next action

- Return to the complete action list.
- Prompt: “Choose where to start. What will you do next, and how will you check it works?”
- Keep this focused on executing the existing plan.

### 4. Build reference

- Leave the nine action labels available as a readable reference while learners build.
- Emphasize the repeating method: build one capability, test it, check the result, then continue.
- Signal that table facilitators are available and actively circulating.
- No autoplay sequence, whole-room interruption or halfway host announcement during building.

### 5. Stop building: check-in

- Host announces the protected checking period and briefly states the process.
- First 10 minutes: table facilitators verify actual results against each learner's agreed success test and discuss blockers.
- Final 5 minutes: learners place status stickers with facilitator confirmation.
- Green: scenario passes twice without fixes between runs.
- Yellow: workflow runs, but output is flawed.
- Red: workflow cannot complete.
- Two runs alone do not establish Green: both must meet the agreed success test. Learners should have their example input, expected result and actual output ready to show, using the success test from their existing plan rather than redefining it here.
- Show evidence-based checking, not continued building or a fresh teaching segment.

## Visual and animation direction

- Prefer recognizable, cropped Day 1 visuals when they are supplied and match the actual environment. Do not invent Day 1 screenshots or claim learners have seen an unavailable asset.
- Use simple conceptual cues when source visuals are unavailable.
- Avoid full-screen interface walkthroughs, numbered click targets and complete prompt examples.
- Use subtle presenter-controlled entrance effects and purposeful movement to explain connections or workflow. Avoid decorative motion, automatic slide advance and autoplay audio.
- Keep the final reference state readable without animation. Support reduced motion if the output is a web presentation.
- Carry forward the established deck style where appropriate. Prioritize readable action labels over decorative elements.

Keep short action labels and cues on screen. Put the longer participant-action explanations, facilitator guidance and timing caveat in speaker notes or a companion facilitation file. If using a familiar interface crop, make it a recognition cue rather than a miniature screenshot that learners must read.

## Table facilitator responsibilities

During the 60 minutes, actively check each learner's next action, observe actual runs, identify blockers and help simplify implementation when necessary. Coach without taking over. Use the action list to locate where the learner is stuck rather than restarting their Day 1 design.

During the 15 minutes, lead verification and confirm status stickers. Observations collected during building can inform the check, but the final status must reflect actual evidence.

Prepare learners' evidence during building to reduce checking delays. Do not imply that every learner can necessarily complete two fresh live demonstrations within the ten-minute verification window; actual run lengths and facilitator capacity need to be considered. Any unresolved checking-capacity issue belongs in the facilitator handoff, not in an invented shorter verification standard.

## Handoff checks

- All nine actions appear, with conditional steps clearly framed.
- No section asks learners to redefine their PAA.
- Learners can identify a next implementation action from the slides.
- Visuals support recall without prescribing every click or prompt.
- The 60-minute build and 15-minute check remain protected.
- Host and facilitator responsibilities are distinct and explicit.
- The unresolved pre-sprint briefing allocation is disclosed in presenter notes or the handoff, not silently solved by changing times.

## References and precedence

Use the latest decisions in this brief for the Sprint 1 slide approach. Use `../CoLab_Day2_Detailed_Timeline.md` for the surrounding schedule and check-in definitions. Use `../CoLab BUILD Master Deck v4.pptx` as the old deck reference, especially slides 131–137. Older slides' halfway announcement or table-case requirement must not override the revised decisions.
