---
name: test-rules
description: Apply when deciding whether to add, change or remove automated tests, reviewing committed checks or resolving a conflict between an existing test and a requested change.
---

# Test rules

Tests protect human decisions while leaving implementation choices replaceable. A green suite tells you which checks passed. Verify the requested outcome through the consumer's interface and be clear about anything those checks left unproven.

## Whose decision would this test preserve?

- Be able to trace each expectation to a decision the user made, an accepted design, a supported contract or a necessary consequence of one of those. A decision made in conversation counts. Express the promise in the test name and assertions without copying chat history into the repository.
- Ask whether a different implementation could satisfy the same request and fail this assertion. If so, identify the independent requirement that rules it out or leave the choice open.
- Current code, existing callers and earlier tests are evidence of behaviour. None of them alone establishes that someone chose to guarantee it. Decide expected results independently using the agreement, a worked example or a trusted reference.

## When a test disagrees with the request

Identify the behaviour the assertion protects and why it was expected. If the request clearly changes that behaviour, update the expectation. If the test only preserves an incidental choice, remove that constraint and keep any useful coverage. Never add a special case to production code just to satisfy the old assertion.

If the original guarantee still applies, fix the regression. Ask only when a genuine conflict remains, such as an existing compatibility promise the request may unintentionally break.

## Select coverage worth maintaining

Prefer a few substantial lifecycle tests per module. Exercise real sequences of use, including promised failure, cancellation and recovery behaviour. Check observable results at meaningful steps so a failure shows where the promise broke. Keep independent scenarios on separate state.

For example, the user requires cancelling an export to leave an existing file untouched. Start with a known file, cancel the replacement, check the original contents, then retry and check the new contents. Leave the temporary filename, cleanup calls and order of internal writes free to change.

- Before adding coverage, identify a plausible consumer-visible failure and what existing tests would miss. Try changing an input or adding an assertion to an existing scenario first.
- Additional scenarios must protect against distinct plausible failures or independently required compatibility behaviour. Different symptoms or inputs alone do not earn separate tests.
- A bug fix can need a detailed reproduction and no new committed test. Weigh the likelihood and impact of recurrence against the cost of maintaining the whole test, including setup, fixtures and helpers. If most of the code recreates an unlikely precondition for a minor issue, use it to verify the fix and discard it.
- Use distinguishable inputs that expose a mix-up. Exact bytes, ordering and counts are valid expectations when consumers can observe and rely on them.
- For a large input matrix, consider one property test of an independently justified invariant.
- Coverage percentages and test counts are diagnostics, not targets.

## Never write these

- Tests of the language, type system, compiler, runtime, standard library or a dependency. This includes types or values asserted to match the declaration they were derived from.
- Tests that copy constants, enums, defaults, mappings or exports from source. Arithmetic on a constant is still a restatement. If a default is promised, exercise what a consumer gets when they omit the option. For a promised type-level API, compile an independent consumer example.
- Tests whose expected value comes from the code under test: comparing a result with itself or with the same logic, pasting the code's output into the assertion, accepting an unchecked snapshot.
- Tests that check no behaviour: no meaningful assertion, only fixtures or mocks, only that internal calls happened, never reaching the path they claim.

Flag these tests for removal when reviewing coverage. Calling one a compatibility check doesn't give it an independent expectation.

## Prove each test detects a real failure

After selecting the coverage worth maintaining, prove sensitivity for each new or materially changed scenario. Failure against the defect establishes sensitivity, not independent value.

- For a bug fix, run against the defect and the fix. Otherwise temporarily break the behaviour locally in a way a consumer would notice, confirm the test fails for that reason, then restore and confirm it passes.
- Changing a restated value or declaration, or failing on missing symbols, fixtures or implementation, proves no behavioural sensitivity.
- Keep a test only if it detects a plausible production failure and adds independent protection under the selection rules above.
- If you could not run the check, say so in the handoff; do not claim it.

## Test through the consumer's boundary

- Call the interfaces consumers use, as they would, with real internal components working together. Prefer end-to-end and integration tests.
- A boundary is a capability and its consumers, not a file, class or export. Exporting a helper does not make it worth its own tests.
- Default to no unit tests for internal helpers. Test a smaller component directly only if its behaviour is itself an agreed contract, or a consequential failure of an agreed guarantee is impractical to exercise through the public interface. Keep the assertion tied to that guarantee. Easier setup or diagnosis alone is insufficient.
- Cover guarantees at their owning layer; additional layers must earn their place under the same selection rules.
- If a behaviour-preserving refactor would invalidate the expectation, the assertion is too specific.
- Round trips and agreement between implementations prove only that relationship, not correctness.
- If awkward combinations reveal an over-permissive interface, flag the design issue. Change the interface only within the agreed scope.

## Use real collaborators

- Use real project-owned code; contain effects with isolated files, stores and transports.
- Setup may establish prerequisites, but must not perform the production decision being verified. Exercise that decision through its owning interface: supplying separate directories tests downstream isolation, not production directory selection.
- Substitute external dependencies only for isolation, determinism or cost, and never let the substitute supply the behaviour under test.
- Do not add production exports, flags, wrappers or injection hooks just to reach internals.
- Heavy mocking, complex setup and repeated exceptions are signs the boundary or design is wrong. Rethink it before adding more test machinery.

## Evolve coverage with the code

- During a refactor, preserve the promised outcomes. Setup and the way assertions are written can change.
- Remove tests and test-only support for retired behaviour.
- Review additions for redundant scenarios, fixtures, helpers and harnesses as well as coverage gaps. Recommend removal where existing coverage provides the same protection.
- Before deleting redundant coverage, confirm the remaining tests protect the same behaviour.
- Never delete, skip or weaken a test solely to get a green suite. When changing an expectation, be able to explain which decision changed or which assumption the test had invented.
