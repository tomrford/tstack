# tstack

Tom's personal skills for testing and maintaining software projects.

- [test-rules](./skills/test-rules/SKILL.md): decide, write and review meaningful test coverage.
- [docs-rules](./skills/docs-rules/SKILL.md): keep repository docs independent of personal context and avoid documenting convention.
- [feature-grounding](./skills/feature-grounding/SKILL.md): assess whether a proposed change fits the project.
- [is-it-a-bug](./skills/is-it-a-bug/SKILL.md) checks for a real trigger and meaningful impact before reporting a bug.
- [ping-pong](./skills/ping-pong/SKILL.md): agree on a concrete target before implementation.
- [sloppy-copy](./skills/sloppy-copy/SKILL.md): remove redundant interface copy and let clear controls speak for themselves.
- [work-summary](./skills/work-summary/SKILL.md): brief a reader on a change or stretch of work.
- [pr-authoring](./skills/pr-authoring/SKILL.md): write a PR title and description from a work summary.
- [lgtm](./skills/lgtm/SKILL.md): review, verify, and merge an accepted change.
- [heartbeat-scratchpad-loop](./skills/heartbeat-scratchpad-loop/SKILL.md): run long-lived tasks with a self-editing heartbeat and compact scratchpad.
- [how](./skills/how/SKILL.md): explain architecture, runtime flow, and ownership.
- [why](./skills/why/SKILL.md): investigate design rationale and whether its constraints still apply.
- [blast-radius](./skills/blast-radius/SKILL.md): assess consequences beyond the diff and substantiate safety assumptions.
- [create-verification-skill](./skills/create-verification-skill/SKILL.md): build a project-specific verification skill and feature map.
- [maintain-verification-skill](./skills/maintain-verification-skill/SKILL.md): keep that verification skill aligned with the real app.
- [responding](./skills/responding/SKILL.md) summarises the outcome and any open decisions.
- [stuck](./skills/stuck/SKILL.md) helps choose an implementation when the behaviour is clear.
- [untangle-codebase](./skills/untangle-codebase/SKILL.md) refactors code around what changes together.

## Install and update

### Claude Code

```
/plugin marketplace add tomrford/tstack
/plugin install tstack@tstack
```

To update, run `/plugin marketplace update tstack`, then `claude plugin update tstack@tstack` in your terminal. Reload plugins or start a new session.

### Codex

Ask **@Plugin Creator** to create a private, skills-only plugin from the packaged ZIP below. Install **tstack** from the returned link. Start a new chat and ask **@tstack** to use a skill. For Cloud, use the same account and workspace.

The account plugin is a snapshot. For subsequent releases, ask Plugin Creator to update the existing plugin with the new ZIP and explicitly delete any files removed from the previous release. Check the installed skill list in a fresh chat.

### Releases

Bump `version` in [plugin.json](./plugin.json) and [.claude-plugin/plugin.json](./.claude-plugin/plugin.json) together. Commit the changes, then run the following from the repository root with Bun and Git installed.

```sh
bun scripts/package.ts
```

The command checks both plugin manifests, the Claude marketplace, icons and skill metadata. It packages the committed Codex files in a temporary directory and prints the commit and ZIP path. Push the same commit to GitHub before updating the account plugin.

## Licences

The verification skills and condensed how, why and blast-radius skills come from Lauren Tan's PStack. See [PStack provenance](./provenance/pstack/README.md) and its [MIT licence](./provenance/pstack/LICENSE). The untangle-codebase skill comes from [caldoai/skills](./provenance/caldoai/README.md) under its [MIT licence](./provenance/caldoai/LICENSE). The personal skills use the [project MIT licence](./LICENSE).
