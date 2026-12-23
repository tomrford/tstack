---
name: pr-authoring
description: Write or update a pull request's title and description for review. Use for "open a PR", "write the PR description", "prepare this for review" or "update the PR description". Covers the PR's text, not opening, review or merge.
---

# PR authoring

Write the PR's title and body for a reviewer who already has the diff.

Ensure you're familiar with the full diff against the target branch and check that it matches the agreed scope. Flag debug leftovers, commented-out code, comments that narrate the code and unrelated changes. Leave any fixes to the surrounding task.

Use a short scoped title naming the change, such as `Workflow: verify review completion at the current head`.

## PR body

Use the following `##` headings in order. Omit sections with nothing to say. If the repository has a PR template, fit the same content into it, including the size table.

- **Why** — Explain the problem, the outcome and the approach in 1–3 sentences.
- **What changed** — Give 1–3 bullets on the result, followed by the size table. Mention paths only when they help the review. For a rename, give both names.
- **Scope** — Make clear what's covered and what remains outside the change. For a small PR, a clause under **What changed** is enough.
- **Decisions** — Explain choices a reviewer might question, the alternatives considered and the trade-offs.
- **Risks** — Say what could break and why. Identify assumptions that still need checking.
- **Verification** — List the checks and their results. Distinguish what you ran from what you inspected. Note gaps or blocked checks. For performance claims, include before and after measurements with units.
- **Needs from you** — Include only questions reviewers must answer before merging.

## Size table

Always include the table under **What changed**. Use the actual PR diff. Run `git diff --numstat <base>...<head>` with the current PR base and head commits, or use the PR's per-file additions and deletions. Exclude local changes and commits outside the PR.

Count each file once. Include fixtures and test helpers under Tests, and lockfiles and vendored code under Generated. Omit empty categories and note binary files separately.

| | Lines |
|---|---:|
| Code | +a / -b |
| Tests | +a / -b |
| Generated | +a / -b |
| Docs and config | +a / -b |

## Final check

Keep the body under about 40 lines. Skip SHAs, rebase history and "based on main" preambles. Attach screenshots or recordings when they demonstrate a claim.

Check the title, body and counts against the final diff and latest results. When the diff changes, replace stale text and recalculate the table.

Opening the PR and its draft state belong to the surrounding task. Review and merge belong to the `lgtm` skill.
