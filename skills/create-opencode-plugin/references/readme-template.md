# README Template (End-User Plugin)

> A user-facing README pattern for OpenCode plugins. Avoid developer-focused internal notes.

<template>

## <Plugin Name>

One-line value statement for end users. Focus on outcomes, not implementation.

### What it does

- 3-5 bullets describing user-visible benefits
- Mention any bundled skills or commands if present
- Keep wording oriented to user workflows

### Installation

Add to your `opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["<package-name>"]
}
```

OpenCode installs plugin dependencies automatically on next launch.

### Usage

Show real user actions:

```
/<command> [optional args]
```

Provide 2-4 examples with concrete inputs and expected outputs.

### Configuration (optional)

If configurable, document the config file path and example JSON. Keep it short:

```jsonc
{
  "option": "value",
  "toggle": true
}
```

### Troubleshooting

- What to check if it doesn't work
- Known limitations or prerequisites
- Link to issues or docs

### License

MIT

</template>

<notes>

- Avoid generic developer guidelines.
- Prefer user tasks, commands, and outcomes.
- Use short sections; keep code blocks minimal.
- If the plugin bundles a skill, mention it in “What it does”.

</notes>
