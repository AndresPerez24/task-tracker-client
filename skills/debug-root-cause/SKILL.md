# Skill: Debug Root Cause

Use this skill when behavior is broken, inconsistent, or failing unexpectedly.

## Goal

Find the root cause first, then apply the smallest reliable fix.

## Workflow

1. Reproduce the issue
   - Capture exact steps, inputs, and observed output.
   - State expected vs actual behavior in one sentence.
2. Narrow the scope
   - Identify the smallest failing unit (function, component, endpoint, query).
   - Isolate one likely boundary at a time.
3. Form hypotheses
   - List 2-4 plausible causes.
   - For each, define what evidence would confirm or reject it.
4. Instrument and verify
   - Add temporary logs/assertions/tests.
   - Confirm the first hypothesis that matches runtime evidence.
5. Fix minimally
   - Change only what is required to resolve the confirmed cause.
   - Avoid broad refactors during the fix.
6. Prevent regression
   - Add or update tests for the failing path.
   - Re-run related tests and any fast sanity checks.

## Output Format

- Problem statement
- Confirmed root cause
- Fix applied
- Test evidence
- Remaining risks (if any)

## Guardrails

- Do not guess the fix without evidence.
- Do not mix multiple unrelated fixes.
- Remove temporary debug code before finalizing.
