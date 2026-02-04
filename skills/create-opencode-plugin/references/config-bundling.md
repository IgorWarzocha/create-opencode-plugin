# Bundling Skills, Agents, and Commands

> Reference for registering bundled assets via the plugin `config` hook

<overview>

Use the `config` hook to register bundled skills, agents, and commands that ship with the plugin package. Paths SHOULD be resolved relative to the compiled entry point using `import.meta.url`.

</overview>

<config_keys>

## Config Keys

### Skills

- Primary key: `config.skills.paths` (array of directories containing `SKILL.md`)
- Legacy compatibility: `config.skill.paths`

### Agents

- Key: `config.agent` (map of agent name to agent config)
- Each agent should include a `prompt` field containing the markdown body.

### Commands

- Key: `config.command` (map of command name to command config)
- Each command entry should include `template` and `description`.

</config_keys>

<patterns>

## Patterns

### Register Skills

```typescript
const skillPath = path.join(__dirname, "skills")
config.skills ??= {}
config.skills.paths ??= []
if (!config.skills.paths.includes(skillPath)) config.skills.paths.push(skillPath)

// Legacy compatibility
config.skill ??= {}
config.skill.paths ??= []
if (!config.skill.paths.includes(skillPath)) config.skill.paths.push(skillPath)
```

### Register Agents

```typescript
config.agent ??= {}
config.agent["plugin-creator"] = {
  ...frontmatter,
  prompt: agentBody,
}
```

### Register Commands

```typescript
config.command ??= {}
config.command["create-plugin"] = {
  template: "/create-plugin",
  description: "Describe and create an OC plugin",
}
```

</patterns>

<notes>

- Prefer deterministic names for agents/commands.
- Always resolve bundled paths relative to the compiled `dist/index.js` location.
- Keep command handling in `command.execute.before` and throw after handling to avoid sending to the LLM.

</notes>
