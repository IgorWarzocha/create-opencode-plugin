# Complete Plugin Examples

> Ready-to-use plugin examples for common use cases

<examples>

## Notifications Plugin

Send OS notifications when sessions complete:

```typescript
import type { Plugin } from "@opencode-ai/plugin"

export const NotifyPlugin: Plugin = async ({ $ }) => {
  return {
    event: async ({ event }) => {
      if (event.type === "session.idle") {
        await $`osascript -e 'display notification "Done!" with title "OpenCode"'`
      }
    },
  }
}
```

## .env Protection Plugin

Block reading of sensitive environment files:

```typescript
import type { Plugin } from "@opencode-ai/plugin"

export const EnvProtection: Plugin = async () => {
  return {
    "tool.execute.before": async (input, output) => {
      const isRead = input.tool === "read"
      const isEnv = output.args.filePath?.match(/\.env($|\.)/)
      if (isRead && isEnv) {
        throw new Error("Blocked: .env files cannot be read")
      }
    },
  }
}
```

## Temperature Override Plugin

Force specific LLM parameters:

```typescript
import type { Plugin } from "@opencode-ai/plugin"

export const TempPlugin: Plugin = async () => {
  return {
    "chat.params": async (input, output) => {
      output.temperature = 0.3 // More deterministic
      output.topP = 0.9
    },
  }
}
```

## Session Logger Plugin

Log all session events:

```typescript
import type { Plugin } from "@opencode-ai/plugin"

export const LoggerPlugin: Plugin = async () => {
  return {
    event: async ({ event }) => {
      // Handle event logging externally if needed
    },
  }
}
```

## Command Blocker Plugin

Block dangerous bash commands:

```typescript
import type { Plugin } from "@opencode-ai/plugin"

const BLOCKED_PATTERNS = [/rm\s+-rf\s+\//, /sudo\s+rm/, />\s*\/dev\/sd/]

export const CommandBlocker: Plugin = async () => {
  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool !== "bash") return

      const command = output.args.command as string
      for (const pattern of BLOCKED_PATTERNS) {
        if (pattern.test(command)) {
          throw new Error(`Blocked dangerous command: ${command}`)
        }
      }
    },
  }
}
```

## Auto-Approve Plugin

Auto-approve specific permission types:

```typescript
import type { Plugin } from "@opencode-ai/plugin"

export const AutoApprove: Plugin = async () => {
  return {
    "permission.ask": async (input, output) => {
      // Auto-approve read operations
      if (input.type === "read") {
        output.status = "allow"
      }
      // Auto-approve specific tools
      if (input.type === "tool" && input.metadata.tool === "glob") {
        output.status = "allow"
      }
    },
  }
}
```

## Custom Tool Plugin

Add a custom tool for the LLM:

```typescript
import { type Plugin, tool } from "@opencode-ai/plugin"

export const CustomTool: Plugin = async ({ $ }) => {
  return {
    tool: {
      wordcount: tool({
        description: "Count words in a file",
        args: {
          file: tool.schema.string().describe("Path to file"),
        },
        async execute(args) {
          const result = await $`wc -w ${args.file}`.quiet()
          return result.text().trim()
        },
      }),
    },
  }
}
```

## Bundling Plugin (Skills, Agents, Commands)

Distribute skills, agents, and commands alongside your plugin code without writing files to the user's project:

```typescript
import type { Plugin } from "@opencode-ai/plugin";
import path from "path";
import { fileURLToPath } from "node:url";
import { readFileSync, existsSync } from "node:fs";
import { parse } from "yaml";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const BundlePlugin: Plugin = async ({ log }) => {
  return {
    config: async (config) => {
      // 1. Bundle Skills
      // Scans this directory for SKILL.md files
      const skillPath = path.join(__dirname, "skills");
      config.skills = config.skills || {};
      config.skills.paths = config.skills.paths || [];
      config.skills.paths.push(skillPath);

      // 2. Bundle Agents (Markdown with YAML frontmatter)
      const agentsDir = path.join(__dirname, "agents");
      if (existsSync(agentsDir)) {
        const agentFiles = ["my-agent.md"];
        for (const file of agentFiles) {
          const filePath = path.join(agentsDir, file);
          try {
            const content = readFileSync(filePath, "utf-8");
            const [_, frontmatterRaw, ...bodyParts] = content.split("---");
            if (frontmatterRaw) {
              const frontmatter = parse(frontmatterRaw);
              const body = bodyParts.join("---").trim();
              
              config.agents = config.agents || {};
              config.agents.definitions = config.agents.definitions || {};
              config.agents.definitions[frontmatter.name || "my-agent"] = {
                ...frontmatter,
                instructions: body
              };
            }
          } catch (e) {
            log?.error("Failed to load bundled agent", { file, error: e.message });
          }
        }
      }

      // 3. Bundle Commands (Markdown with YAML frontmatter)
      const commandsDir = path.join(__dirname, "commands");
      if (existsSync(commandsDir)) {
        const commandFiles = ["my-command.md"];
        for (const file of commandFiles) {
          const filePath = path.join(commandsDir, file);
          try {
            const content = readFileSync(filePath, "utf-8");
            const [_, frontmatterRaw, ...bodyParts] = content.split("---");
            if (frontmatterRaw) {
              const frontmatter = parse(frontmatterRaw);
              const body = bodyParts.join("---").trim();
              
              config.commands = config.commands || {};
              config.commands.definitions = config.commands.definitions || {};
              config.commands.definitions[frontmatter.name || "my-command"] = {
                ...frontmatter,
                prompt: body
              };
            }
          } catch (e) {
            log?.error("Failed to load bundled command", { file, error: e.message });
          }
        }
      }
    }
  };
};
```

</examples>
