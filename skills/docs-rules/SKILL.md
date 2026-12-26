---
name: docs-rules
description: Apply when writing, changing or reviewing code comments and repository documentation, including READMEs and agent instructions, and when finishing work described by an implementation spec.
---

# Docs rules

Let the code show how the system works. Preserve the reasons a future maintainer would need to understand a decision or avoid undoing it. Every extra description of the same behaviour is another place that can go stale and mislead the next reader.

## Keep local reasons beside the code

Default to no comment. If a comment would explain what the next few lines do, improve the names or structure until the code says it directly.

Keep a short comment when the reason belongs to a particular line or block and a reader could reasonably make the wrong change without it. For example, where an exporter creates its temporary file outside the output folder, “Write to a temporary file first” adds nothing. “The importer treats every file in the output folder as a completed export” explains why the location matters.

Remove comments whose rationale no longer applies. Preserve directives used by tools, required notices and public API documentation that callers rely on.

## Let Git keep the history

Keep repository documents authoritative for the current state of the project. Update plans and specifications in place as decisions change. Remove superseded requirements and completed TODOs instead of annotating them with what replaced them or how they were implemented.

Git records what changed. Preserve why a decision was made when that reasoning still matters to someone working with the current design.

## Retire the implementation spec

When finishing a change, revisit the plan or spec that guided it. Read the implementation to establish what shipped. Check it against the agreed behaviour before removing anything. An unmet requirement is still open.

Delete completed instructions and descriptions that now just paraphrase functions. Keep any still-relevant rationale in the closest useful place. If a temporary spec has served its purpose and nothing else remains, remove it and clean up links to it. A one-line constraint rarely needs a new document.

Keep specifications that are themselves a maintained project deliverable, such as a published protocol specification. The existence of a spec alone does not make it one.

## Keep personal context out of the repository

- Instructions about how the agent should work on someone's machine are not project requirements. Follow them during execution without copying them into code, scripts, configuration, examples or documentation, including repository agent instructions.
- Do not carry personal paths, machine names, wrappers, preferences, policies or conversation history into project artifacts unless the user explicitly makes them part of the project.
- Saying "on the author's machine" or putting the detail in an optional note does not make it belong. Removing a name while retaining the personal assumption is still a leak.
- Write for someone with the repository and its declared prerequisites, with no access to the user or this conversation.

## Treat convention as documentation

- Do not document facts a reader can find where that kind of fact normally lives: versions and settings in tool configuration, scripts in the package manifest, an entrypoint in the conventional entrypoint file. Do not turn those sources into prose inventories.
- A standard setting in its standard file needs neither an explanation of its value nor a pointer telling readers where to find it. For example, a package manager's release-age setting does not need repeating in the README.
- Links and file pointers must resolve a real discovery problem. "The entrypoint is in main.c" adds nothing when that follows convention.
- Document consequential departures from convention, non-obvious prerequisites and decisions that readers cannot reasonably recover from the usual sources. Keep essential setup or usage instructions focused on completing the task.

## Make the smallest necessary change

- Correct guidance affected by the change. "Update the docs" does not call for a new maintenance guide, generic tool tutorial or record of the investigation.
- Before adding a passage, identify its reader, the task or decision it helps with, and what would be missing without it. If convention, existing guidance or the authoritative source already supplies the answer, omit it.
- "It is accurate", "for completeness", "to make it explicit" and "future maintainers might find it useful" do not justify redundant documentation. When in doubt, leave it out.
