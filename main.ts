// Vibe Check entry — a one-file program that writes one sentence
// naming the vibe this codebase gives off.
//
// The sentence lives in vibe.txt next to this script and is resolved
// relative to the script file, never the working directory. This file
// only ever writes into $MAKEFUN_OUTPUT_DIR, never into its own folder.

import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sentence = readFileSync(join(scriptDir, "vibe.txt"), "utf8").trim();

// Gate: exactly one sentence, 1-199 chars, not only whitespace.
if (sentence.length < 1 || sentence.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${sentence.length}`);
}
if ((sentence.match(/\./g) ?? []).length !== 1 || !sentence.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");
console.log(`Wrote ${sentence.length} chars to ${join(outDir, "entry.txt")}`);
