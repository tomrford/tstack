# tstack

Tom's personal skills for testing and maintaining software projects.

- [test-rules](./skills/test-rules/SKILL.md): decide, write and review meaningful test coverage.
- [docs-rules](./skills/docs-rules/SKILL.md): keep repository docs independent of personal context and avoid documenting convention.
- [feature-grounding](./skills/feature-grounding/SKILL.md): assess whether a proposed change fits the project.
- [north-star](./skills/north-star/SKILL.md) explores what it would take to reach a fixed goal, what would break and which trade-offs are unavoidable.
- [bug-classification](./skills/bug-classification/SKILL.md) checks the trigger, likelihood and severity of a bug to recommend a proportionate response.
- [sloppy-copy](./skills/sloppy-copy/SKILL.md): remove redundant interface copy and let clear controls speak for themselves.
- [pr-authoring](./skills/pr-authoring/SKILL.md): write a title and description grounded in the PR diff.
- [delegation](./skills/delegation/SKILL.md) helps brief other agents and preserve independent judgement.
- [lgtm](./skills/lgtm/SKILL.md): review, verify, and merge an accepted change.
- [reflection](./skills/reflection/SKILL.md) compares substantial work with the agreed plan and shares what the agent learned in the final reply.
- [socratic-tutor](./skills/socratic-tutor/SKILL.md) teaches a topic through guided questions, spaced review and a final assessment.
- [create-verification-skill](./skills/create-verification-skill/SKILL.md): build a project-specific verification skill and feature map.
- [maintain-verification-skill](./skills/maintain-verification-skill/SKILL.md): keep that verification skill aligned with the real app.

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

The verification skills come from Lauren Tan's PStack. See [PStack provenance](./provenance/pstack/README.md) and its [MIT licence](./provenance/pstack/LICENSE). The personal skills use the [project MIT licence](./LICENSE).
