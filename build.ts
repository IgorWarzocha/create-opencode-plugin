import { $ } from "bun";
import { mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";

console.log("Building plugin...");

if (existsSync("dist")) {
  await $`rm -rf dist`;
}
await mkdir("dist");

await $`tsc`;

await $`cp -r skills dist/`;
await $`cp -r agents dist/`;
await $`cp -r commands dist/`;

console.log("Build complete!");
