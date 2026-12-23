---
name: bug-classification
description: Check suspected bugs and code review findings for a real trigger. Weigh likelihood and severity before reporting an issue, triaging feedback or proposing a fix.
---

# Bug classification

A bug you can imagine in isolation is not a bug until a real caller can hit it and feel the difference.

## 1. Name the exact conditions

State the specific inputs, state, and timing required for the failure to occur.

Vague hand-waving ("if X is null", "under concurrency", "if a race happens") does not pass. Name the exact values and sequence of events that reach the bad path.

## 2. Trace a real trigger

Show what real user actions, API calls, persisted data, or runtime events can feasibly produce those conditions from an actual entry point.

Check the real call paths, types, validation, locks and lifecycle guarantees already in place. If every caller prevents the bad state, drop the finding. Don't add a guard "just in case."

If reachability is unclear, identify the missing fact and check it. Lack of evidence alone doesn't make a failure rare.

## 3. Compare actual vs. expected behaviour

Assuming the trigger runs, trace what happens today—including how callers, retries, or error handlers respond—and put it next to what the user or API caller would expect instead.

Verify the downstream behaviour in the code rather than guessing it.

## 4. Weigh likelihood and severity

**Likelihood.** How often do users take this path, and how often would the required conditions coincide when they do? Use evidence from supported workflows, defaults, real inputs or incident reports. If you can't estimate frequency, say what's unknown.

**Severity.** When it happens, who is affected, what do they lose and how do they recover? A failed save that leaves the draft intact and offers a retry has different consequences from one that silently discards the draft.

## Choose a proportionate response

| Likelihood | Minor, easy to recover from | Serious or hard to reverse |
|---|---|---|
| Rare | Usually leave it alone. | Flag it and look for a narrow way to prevent the harm. |
| Frequent | Consider the cumulative cost. A small fix may pay for itself. | Prioritise a fix and verify it against the triggering conditions. |

Compare the harm avoided with the complexity, maintenance cost and regression risk of the proposed fix. A real bug can still be a poor reason to redesign a subsystem.

When reporting a finding, give the trigger, expected and actual behaviour, likely frequency, impact and recommended response. If a serious consequence depends on an unverified condition, flag the uncertainty and the smallest check that could settle it.
