---
name: create-verification-skill
description: Use when asked to create a reusable, repo-specific skill and feature map for end-to-end verification. For a routine change, use the project's existing verification instructions.
---

# Create a verification skill

Write a skill that lets an agent unfamiliar with the project work out which features a change could affect, exercise them as a user would and judge the result. The agent runs the checks using the tools available to it.

## Learn how to use the product

Look at the repository's guidance, source, existing tests and fixtures. Run the product and explore it. Find the main workflows, the different ways users enter them and the state they share. Ask about gaps only when they materially affect what to verify or how to run it safely.

Prefer the project's existing tools and fixtures. For a web app, use a browser. For a CLI, invoke the actual commands. A passing package test alone can't establish what a user saw in the browser.

Avoid building a parallel E2E suite. Add a helper only where there's a concrete obstacle, such as generating a specific input that would be impractical to create by hand. Show how to run it and check that it works.

## Write the project skill

Create `.agents/skills/verify-<app>/SKILL.md` with a matching YAML `name` and a `description` that triggers on changes to the app, regressions and pre-merge verification. Give future agents the project-specific information they need.

- **Target.** How to launch the app or find the right preview, confirm the build or revision, and tell when it's ready. Include any build steps needed for local changes to reach the running app.
- **Isolation.** Which state is shared across runs, what disposable data or profiles to use and how to avoid interfering with the user's session.
- **Interaction.** How to reach the product through its real interfaces, including any unusual controls, required permissions or tooling limitations. Use stable names and observable state where possible.
- **Evidence.** How to check the visible result and any side effects, where to keep the evidence and which claims need a particular environment. For example, decoding samples successfully doesn't establish that the chart rendered them correctly.
- **Cleanup.** How to restore changed state and stop only what the run started, including after a failed attempt. Keep the evidence.

## Map the functionality

Create `features/README.md` beside the skill as an index. Group related workflows into files that an agent can read selectively. Aim to cover the product's meaningful user-facing functionality, including less obvious entry points, failure paths and interactions between features.

For each workflow, give the starting state and inputs, ways to reach it, actions to take, expected results and what to inspect. Include concrete fixtures and known values where useful. Explain which other workflows could be affected when this one changes.

For example, to verify replacing a trace, start with a trace loaded and a saved signal definition in use. Load a second trace. Check that signals unique to the old trace disappear, the saved definition remains available and the new data can be plotted. Opening a bundled demo might exercise the same parser while bypassing the file chooser entirely.

See the [bundled Notes feature map](references/feature-map-example/README.md) for examples of indexing workflows and verifying creation and search. Adapt the headings and tools to the project. Ground expectations in agreed behaviour, supported contracts and independently understood inputs. Flag uncertainty where the only evidence is what the current build happens to do.

## Make the map part of everyday verification

Include these instructions in the generated skill so they apply whenever an agent changes the product.

1. Read the index and select the affected workflows, including other features that share state or depend on the changed behaviour.
2. Exercise the affected entry points against the intended build. Check the requested outcome and what should remain unchanged. A check through one route proves only that route.
3. Record the target, actions and observed results. Retain enough evidence to substantiate the claims. Identify affected paths that were blocked or left untested.
4. When the change affects how a feature works or how to verify it, update the relevant instructions and map entries alongside the change. Verify the revised steps. Keep product defects distinct from errors in the map.

## Try it before handing it over

Follow the written instructions from setup through cleanup. Exercise representative workflows across the distinct interfaces and interaction methods. Fix gaps in the instructions and retry. Confirm the evidence survives cleanup.

Report what you exercised and which parts of the map still need live verification. If you couldn't run the product, label the skill a draft and explain the blocker.
