---
name: feature-grounding
description: Decide whether a feature request belongs in this project and what form it should take, especially when bringing a downstream application's needs upstream.
---

# Feature grounding

Treat the request and any attached code as evidence of a need and one possible solution. Give a read-only recommendation in the conversation. Leave implementation to the surrounding task.

## Establish the need

What is the caller trying to do, and where does the project fall short today? Check the reported limitation against relevant code or a focused reproduction.

Describe the outcome in terms another user of this project would recognise. Preserve the constraints that matter to the caller. Identify which ones come from that application's workflow, terminology or policies.

## Ground it in the repository

Establish the project's purpose, supported uses and relevant contracts from guidance, interfaces, implementation and tests. Consult history where intent is unclear. Distinguish documented direction from inference and current behaviour.

Try to meet the need through existing interfaces first. If there's a gap, decide which part this project is best placed to solve and which decisions should stay with the caller.

For example, an application wants an importer to skip invalid rows so it can show all errors in one go. Can the caller already validate each row? If the importer stops at the first error, collecting row-level diagnostics could meet the need while preserving strict imports. The application can still decide whether to accept partial data.

## Decide what to support

Decide which capabilities and guarantees the project should provide for its users. Assess their value, effects on other supported uses, defaults, failure behaviour and ongoing maintenance cost.

Recommend accepting, reframing or rejecting the request based on that fit. Acceptance is not assumed. When a change is justified, recommend the smallest coherent capability that meets the need. Justify broader capability through demonstrated needs or established contracts; one real use case can be sufficient.

Account for each material requirement: supported today, proposed here, addressed separately, outside scope or unresolved. Explain consequential departures from the supplied proposal.

## Check the outcome and recommend

Walk the original caller through the recommendation. What would they use, what would they still have to implement, and would it solve their problem? Distinguish a plausible approach from one you've verified. If you recommend declining, explain which project goal or commitment the change would conflict with.
