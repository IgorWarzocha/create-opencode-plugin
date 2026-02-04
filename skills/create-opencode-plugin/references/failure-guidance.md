# Failure Guidance Messages

> Pattern for surfacing helpful, non-LLM troubleshooting guidance when a plugin fails

<overview>

Plugins SHOULD provide clear, actionable guidance when a dependency or integration fails. The goal is to help users self-resolve without sending anything to the LLM.

</overview>

<guidelines>

## When to Use

Use this pattern when:

- A required dependency is missing or misconfigured
- An external service is unreachable
- Auth resolution fails
- A plugin feature is disabled by configuration

**Avoid**:

- Requiring the LLM to diagnose errors the plugin can explain
- Silent failures with no user feedback

</guidelines>

<pattern>

## General Pattern

1. Detect failure conditions and capture a **reason** and **details**.
2. Format a short, actionable message for the user.
3. Display it as an inline status message or toast (fallback if inline fails).

</pattern>

<example>

## Example Message Template

```text
▣ Plugin Status | Feature unavailable

Reason: <short reason>
Details:
- <detail 1>
- <detail 2>

Next steps:
1. <actionable step>
2. <actionable step>

Config: <path to config file>
Support: <issue URL or docs>
```

</example>

<implementation>

## Implementation Notes

- Prefer inline status messages for multi-line guidance.
- If the session context is unavailable, fall back to a toast.
- Keep the message short and actionable.

</implementation>
