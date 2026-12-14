// Entry for the make.fun bounty "The Funniest One-Line Late Excuse".
// Writes the one-line excuse to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "I was on my way, but the elevator stopped on every floor like it was collecting side quests.";

const OUTPUT_FILE = "entry.txt";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, OUTPUT_FILE), ENTRY_TEXT + "\n", "utf8");
}

main();
