# Skill: Review Code Quality

Use this skill when reviewing a diff, pull request, or set of local changes.

## Goal

Find meaningful issues early, prioritized by risk and user impact.

## Review Order

1. Correctness
   - Does the code do what it claims?
   - Are edge cases and failure paths handled?
2. Regressions
   - Could existing behavior break silently?
   - Are contracts (API, schema, component props) preserved?
3. Security and data safety
   - Input validation, auth checks, secrets exposure, unsafe data handling.
4. Maintainability
   - Naming clarity, cohesion, duplication, complexity, dead code.
5. Tests
   - Are there tests for new behavior and key failure modes?
   - Do tests verify behavior, not implementation details?

## Severity Model

- High: likely bug, data loss, security issue, or major regression risk.
- Medium: correctness risk under common edge conditions or maintainability concern.
- Low: minor clarity/style improvements that do not change behavior.

## Output Format

1. Findings (ordered by severity)
   - Severity
   - File/symbol affected
   - Why it matters
   - Suggested fix
2. Open questions or assumptions
3. Short quality summary

## Guardrails

- Be specific and actionable.
- Do not list trivial nits as major findings.
- If no issues are found, state that clearly and mention residual risk/testing gaps.
