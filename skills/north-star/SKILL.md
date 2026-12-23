---
name: north-star
description: Use when the user asks to treat a goal as fixed and explore what going all the way would cost, break or rule out. Skip ordinary feature requests.
---

# North star

Assume for this discussion that the user has decided the full outcome is worth pursuing. What would it take to get there? This is a thought experiment. It grants no permission to make changes.

## Hold the goal fixed

State what success would look like in terms the user could verify. Keep every part of the outcome intact. If the user has also fixed a particular approach, include it. Otherwise treat the approach as open.

Describe the strongest credible way to reach the goal before offering compromises. Consider replacing existing designs, changing defaults or dropping compatibility. Make the consequences of those choices explicit. If a proposed fix quietly gives up part of the goal, it counts as a compromise.

## Test the objections

For each objection that might change the decision, identify what would actually fail, under what conditions and who would notice. Check the relevant code, contracts or evidence. Ask what would have to change for the objection to disappear.

- **Fixable.** What work would preserve both the goal and the affected behaviour? Give a sense of the effort and ongoing cost.
- **Trade-off.** What would we have to give up to get the full outcome? Name the affected users or guarantees and what a migration could recover.
- **Deal-breaker.** Which two requirements cannot coexist, and why? Check whether a different design avoids the conflict before declaring the goal impossible.

Keep unknowns separate. Give the smallest check that would settle a consequential uncertainty. Drop unsupported objections. If the only obstacle is a design choice we can change, say so.

## Give the user the decision

Lead with whether the full goal looks achievable and the biggest price of getting there. Focus on the few consequences that matter. If nothing substantial stands in the way, say that plainly.

For example, suppose the goal is to edit shared documents while fully offline. Local storage and a way to reconcile edits on reconnect are engineering work. Users may have to accept that offline edits can conflict. Guaranteeing that disconnected users always see each other's latest edits is impossible without a communication path. The decision is whether immediate visibility is actually required.
