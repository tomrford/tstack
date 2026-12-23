---
name: maintain-verification-skill
description: Update a project's verification skill and feature map as behaviour changes, or audit them against the source and running product. Use a full audit only when requested.
---

# Maintain a verification skill

Find the project's verification skill and feature map, usually under `.agents/skills/verify-<app>/`. If none exists, point the user to `create-verification-skill`. Preserve the project's own layout and conventions where they work.

## Choose the scope

**During a change**, follow the affected workflows and their dependencies. Update the relevant instructions when the change adds or removes a feature, changes an entry point or expected result, or exposes an inaccurate recipe. Reuse checks from the current task when they already demonstrate the revised steps on the right build.

**For a full audit**, compare the index and feature files with the current product. Look for missing functionality as well as stale entries. Check user-facing surfaces such as routes, menus, shortcuts and commands, and review recent changes for gaps. Trace each feature in source and exercise every feature live, even where the instructions look correct.

## Check the instructions in practice

Follow the project skill as another agent would, using the tools available. Confirm the target, build and starting state. Use the documented inputs and actions. Where features overlap, a single realistic workflow can verify several of them. Record which entry points were actually exercised.

If a step fails, first check the environment and prerequisites. After an unexpected result, restore a known state before retrying. A missing permission, unavailable device or unsupported renderer can limit what you can prove. Record the attempted route, the blocker and what remains unverified.

## Decide what needs correcting

- **Instructions are stale.** The product changed intentionally. Update the affected steps, expected results and related index entries. Remove obsolete instructions.
- **The verification method fails.** The feature works but the fixture, helper or recipe no longer reaches it. Repair the method and run it again.
- **The product may be wrong.** Check the agreed behaviour and use `bug-classification` to assess the discrepancy. Report a regression separately. Never rewrite the expected result just to make the current build pass.

If intent is unclear, identify the decision needed before changing the expectation. A difference between the map and the running app alone doesn't establish which is right.

## Finish

Keep maintenance edits inside the verification skill and its supporting files. Leave product changes and PR handling to the surrounding task. Re-run corrected recipes, clean up the state you created and retain the evidence.

Summarise what you covered, what changed and any product findings or gaps. A full audit is incomplete if any feature lacked source or live coverage. Keep run-specific notes out of the maintained map.
