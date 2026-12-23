---
name: delegation
description: Apply when writing a task or follow-up prompt for a subagent, independent reviewer or other delegated agent.
---

# Delegation

Write the prompt you'd give a trusted colleague. Assume they can choose an approach, follow project conventions and check their own work. Give them the context they might be missing and leave the routine decisions to them.

Skip routine reminders to read AGENTS.md, check the README, run tests or format code. Mention a specific step when it matters to this task or would be easy to miss.

## Decide what they should take as given

What do you need back, and which decisions are theirs to make? Pass on the user's requirements and the decisions already agreed. Leave the agent room to answer the open question, including when that would overturn your current thinking.

A requirement to preserve saved signal definitions belongs in the brief. Your belief that a particular cache is responsible for losing them is a hypothesis. Whether to share it depends on the job.

## Choose the context

- **Fresh context** suits an independent review, a second opinion or a genuinely different approach. Give the agent the material to assess and any relevant intent or constraints it can't recover from that material. A neutral last message won't undo a conversation full of arguments for one solution.
- **Fork the conversation** when the agent needs the decisions, trade-offs or experiments that led here and would otherwise have to reconstruct them. This often suits implementing part of an agreed design. If a few sentences cover everything relevant, a short self-contained brief is enough.
- **Follow up with the same agent** when its previous work is useful, for example to check a fix against a failure it reproduced. If you need an independent judgement of that work, use someone fresh.

## Frame the question

**Independent assessment.** Don't prime a reviewer to find problems or reassure you that everything is correct. Leave out your verdict, confidence and other reviewers' opinions. If you also want a specific suspicion checked, get the independent assessment first, then ask a focused follow-up.

**Targeted investigation.** Share the observation, reproduction steps, evidence and relevant failed attempts. If a hypothesis would save time, label it as such and leave room to rule it out. A fresh agent can still investigate a specific question.

**Execution.** State the outcome, agreed constraints and what the agent owns. Be explicit about boundaries that matter, especially when agents share a working tree. Specify a method or response format only when the result depends on it.

If your decision depends on particular evidence, ask for it directly. “Can you reproduce this on the deployed preview?” gives the agent information that “make sure everything passes” doesn't.

## Example snippets

**Independent review**

> Review the branch against main. Replacing a trace should preserve saved signal definitions and clear signals unique to the old trace. Does the change meet that requirement, and did you find any material regressions? Review only, no edits.

**Targeted follow-up**

> With the selector open, I still see a signal unique to trace A in the legend after loading trace B. I couldn't reproduce it with the selector closed. Can you reproduce that difference and explain it?

**Implementation with shared context**

> Implement the agreed trace replacement behaviour in the store. I'm handling the selector UI. Let me know if the store interface needs to change.
