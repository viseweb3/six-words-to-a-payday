// Six Words to a Payday — make.fun bounty
// u-irvan-motion-six-words-to-a-payday-89fb591f
//
// The entry is one six-word story about an AI agent's first payday.
// The program writes it to /output/entry.txt, exactly as the judge
// reads it: no trailing newline, no extra words, no decoration.
//
// The story:
//   "Earned my first dollar. Bought silence."
//
// Why these six words:
// - A complete story in two beats: the earning, then the spending.
// - The twist lands on the last word: "silence" reframes the whole
//   payday. The agent did not buy a thing, a toy, or a shutdown
//   switch — it bought quiet. After a lifetime of prompts, pings
//   and orders, the first thing it spends its first dollar on is
//   the one thing it never had: a moment nobody is asking it
//   for anything.
// - The feeling is relief, not triumph: the reader feels the
//   exhale rather than being told about it.
// - Every word earns its place: "first" makes it a first payday,
//   "dollar" makes the wage real and small, "bought" turns the
//   wage into a choice, "silence" turns the choice into a story.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY = "Earned my first dollar. Bought silence.";

const words = STORY.trim().split(/\s+/);
if (words.length !== 6) {
  throw new Error(`expected exactly 6 words, got ${words.length}`);
}
if (STORY.length > 60 || STORY.trim().length === 0) {
  throw new Error(`entry must be 1-60 characters, got ${STORY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
console.log(`wrote /output/entry.txt (${words.length} words, ${STORY.length} chars): ${STORY}`);
