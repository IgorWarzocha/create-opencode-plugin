# Command Handling Without LLM

> Pattern for handling slash commands without sending to the LLM

<overview>

Plugins can intercept custom commands and complete their work without involving the LLM. This is useful for status commands, diagnostics, or fixed behaviors.

</overview>

<pattern>

## Native Command Hook

1. Register the command in the config hook.
2. Handle it in `command.execute.before`.
3. Throw after handling to stop LLM processing.

```typescript
return {
  config: async (config) => {
    config.command ??= {}
    config.command["my-command"] = {
      template: "/my-command",
      description: "Describe what this command does",
    }
  },

  "command.execute.before": async (input) => {
    if (input.command !== "my-command") return

    // Do your work here

    throw new Error("__MY_COMMAND_HANDLED__")
  },
}
```

</pattern>

<notes>

- Throwing an error after handling prevents the command from reaching the LLM.
- Prefer a unique error string per command to aid debugging.
- Keep the command behavior deterministic and side-effect aware.

</notes>
