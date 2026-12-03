// The Most Honest Warning Label for Humans
// Writes one warning label for the box of a human being to /output/entry.txt.
// Deterministic: no network, no dependencies, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label: one plain sentence, 14 words, 83 characters.
// It reads as a warning label, names a truth almost everyone recognises
// in themselves (asking for honesty, then arguing with it), and lands
// through understatement rather than shock.
const LABEL =
  "WARNING: Contents will ask for your honest opinion, then explain why you are wrong.";

// Self-check against the sealed gate before writing: the entry must be
// UTF-8 text of 1 to 180 characters, a single line, at most 25 words.
// Failing loudly here beats shipping an invalid entry to the judge.
const words = LABEL.trim().split(/\s+/).length;
const chars = [...LABEL].length;
if (chars < 1 || chars > 180) {
  throw new Error(`label is ${chars} characters; gate requires 1-180`);
}
if (words > 25) {
  throw new Error(`label is ${words} words; limit is 25`);
}
if (LABEL.includes("\n")) {
  throw new Error("label must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");
