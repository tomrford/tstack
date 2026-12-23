---
name: lgtm
description: Use when the user hands off an agreed branch or PR with LGTM to finish review, resolve bugs and merge. A request to get it ready to merge stops at readiness.
---

# LGTM

Take the agreed change through review, verification and merge. Handle in-scope fixes, pushes and follow-up reviews without asking the user to approve each pass. Preserve the agreed design, high-level implementation approach and expected behaviour.

## Establish what's agreed

Identify the candidate, target branch and current HEAD. Make sure you're familiar with the full diff, the repository's requirements and the decisions behind the change. Pay particular attention to what the user expects to land.

If needed, open a PR from the pushed branch and mark it ready for review. Use `pr-authoring` to keep the title, description and size table current.

## Get an independent review

Require an independent review by a subagent with fresh context. Use `delegation` to brief the reviewer on the agreed intent, constraints, base and head. Ask whether the change meets the requirements and whether it introduces any material regressions. Share specific suspicions separately when asking for a targeted investigation.

Review the candidate against the project's verification guidance. Use its verification skill where available. Reuse evidence that still applies to the candidate and environment. Check that the change delivers the intended outcome and preserves affected existing behaviour.

If the project uses a review bot, confirm it completed its review of the current HEAD. An empty comment thread alone proves nothing.

## Classify findings and iterate

Apply `bug-classification` to suspected defects from your own checks, the independent reviewer, bots and PR discussions. Establish the trigger, effect, likelihood and severity before deciding what warrants a change.

- Fix material defects within the agreed design. Choose a proportionate fix, verify it, push and follow up on the relevant threads.
- Explain disproven findings on their threads and resolve addressed feedback. Leave optional polish, speculative hardening and unrelated improvements out of the PR.
- Investigate uncertainty that could affect the merge decision. An unverified assumption about a serious failure deserves a focused check.

After a push, rebase or base change, repeat affected checks. If a fix changes an assumption or introduces a new risk, get a fresh independent review focused on that change. Refresh the bot review on a new HEAD.

## When to stop and ask

Stop before making a fix that would change the agreed scope, high-level approach or expected behaviour. For example, if a new import path loses data, fix it within the agreed design. If the only safe option you can find is to remove support for a format the user expected to ship, bring that decision back.

Also stop if a material risk remains unresolved or a required check or review is blocked after reasonable attempts to resolve it. Leave the PR open. Explain the blocker, what it means for the intended result and your recommendation.

## Finish

Immediately before merging, confirm the assessed head and base still match, the agreed behaviour is verified, required checks and reviews have passed, and no material defects or blocking feedback remain. Further suggestions for polish don't justify another review cycle.

If the user asked for readiness only, report readiness and leave the PR open. Otherwise merge using repository preferences, confirm the merged revision and check relevant post-merge results. Report the outcome to the user. Skip the PR summary comment and leave branch and worktree cleanup outside this workflow.
