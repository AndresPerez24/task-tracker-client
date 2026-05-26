# Reusable LLM Skills

This folder stores generic skill prompts that can be used with any LLM.

## Structure

Each skill lives in its own directory with a `SKILL.md` file.

## How to Use With Any LLM

1. Open the skill markdown file.
2. Copy the full content into your chat as system/context instructions.
3. Add your task details under a short `Task:` section.

## Suggested Prompt Wrapper

Use this wrapper for consistency:

```text
You are using the following skill instructions:
[paste SKILL.md content]

Task:
[describe what you want done]
```

## Included Skills

- `debug-root-cause`: Structured debugging workflow.
- `implement-safe-change`: Safe, minimal-change implementation workflow.
- `review-code-quality`: Severity-based code review checklist.
