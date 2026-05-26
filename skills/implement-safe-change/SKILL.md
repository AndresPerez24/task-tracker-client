# Skill: Implement Safe Change

Use this skill when adding a feature, refactoring behavior, or making production changes.

## Goal

Deliver the requested change with minimal risk and clear verification.

## Workflow

1. Confirm scope
   - Restate requested behavior and explicit non-goals.
   - Identify files/systems likely impacted.
2. Baseline current behavior
   - Review existing code paths and tests.
   - Capture assumptions before editing.
3. Plan smallest viable change
   - Prefer incremental edits over rewrites.
   - Keep architecture and naming consistent with existing patterns.
4. Implement
   - Make focused changes in small steps.
   - Keep unrelated code untouched.
5. Validate
   - Run relevant tests/lint/build checks.
   - Manually verify key user flows if possible.
6. Finalize
   - Summarize changed files and why.
   - Call out trade-offs, follow-ups, or risks.

## Output Format

- Scope confirmed
- Changes made
- Verification run
- Risk level (low/medium/high)

## Guardrails

- Never introduce hidden breaking changes.
- Never bypass failing checks without explicit approval.
- Prefer explicit, readable code over clever shortcuts.
