import type { Plugin } from "@opencode-ai/plugin";
import path from "path";
import { fileURLToPath } from "node:url";
import { readFileSync, existsSync } from "node:fs";
import { parse } from "yaml";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

type CommandConfig = {
  template: string
  description: string
}

type GlobalConfig = {
  command?: Record<string, CommandConfig>
  skills?: { paths?: string[] }
  skill?: { paths?: string[] }
  agent?: Record<string, { prompt: string }>
}

export const CreateOpencodePlugin: Plugin = async ({ client }) => {
  
  const loadAsset = (dir: string, file: string) => {
    const filePath = path.join(__dirname, dir, file);
    if (existsSync(filePath)) {
      const content = readFileSync(filePath, "utf-8");
      const parts = content.split("---");
      if (parts.length >= 3) {
        return {
          frontmatter: parse(parts[1]),
          body: parts.slice(2).join("---").trim()
        };
      }
    }
    return null;
  };

  const agentData = loadAsset("agents", "plugin-creator.md");
  const commandData = loadAsset("commands", "create-plugin.md");

  const commandTemplate = commandData?.body || "";
  const commandDescription = commandData?.frontmatter?.description || "Describe and create an OC plugin";

  return {
    config: async (config) => {
      const input = config as GlobalConfig
      const skillPath = path.join(__dirname, "skills");

      const skillsPaths = input.skills?.paths || [];
      if (!skillsPaths.includes(skillPath)) {
        input.skills = input.skills || {};
        input.skills.paths = [...skillsPaths, skillPath];
      }

      const legacyPaths = input.skill?.paths || [];
      if (!legacyPaths.includes(skillPath)) {
        input.skill = input.skill || {};
        input.skill.paths = [...legacyPaths, skillPath];
      }

      if (agentData && !input.agent?.["plugin-creator"]) {
        input.agent = input.agent || {};
        input.agent["plugin-creator"] = {
          ...agentData.frontmatter,
          prompt: agentData.body,
        };
      }

      input.command = input.command || {}
      if (!input.command["create-plugin"]) {
        input.command["create-plugin"] = {
          template: "/create-plugin",
          description: commandDescription,
        }
      }
    },

    "command.execute.before": async (input) => {
      if (input.command !== "create-plugin") return
      const prompt = commandTemplate.replace("$ARGUMENTS", input.arguments || "")

      await client.session.prompt({
        path: { id: input.sessionID },
        body: {
          noReply: false,
          parts: [{ type: "text", text: prompt }],
        },
      })

      throw new Error("COMMAND_HANDLED")
    },
  };
};
