// Pitch a Game in One Line — make.fun one-line entry.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback
// /output/entry.txt), enforcing the competition gate before writing, then
// reads it back and verifies bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "GRAVEYARD SHIFT: you are the night guard at a haunted laundromat, folding ghosts\u2019 laundry before dawn or they fold you.";
const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// Gate: exactly one line, one sentence, within the char limit, no edge spaces.
if (LINE !== LINE.trim()) fail("line has leading or trailing whitespace");
if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  fail(`line is ${LINE.length} chars, limit is ${MAX_CHARS}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) fail("line contains a newline");
if (!/[.!?]$/.test(LINE)) fail("line does not end with terminal punctuation");
const sentences = LINE.split(/(?<=[.!?])\s+(?=[A-Z0-9"\u201c])/).length;
if (sentences !== 1) fail(`line has ${sentences} sentences, expected 1`);
if (LINE.trim().split(/\s+/).length < 3) fail("line is too short");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LINE) fail("read-back mismatch");
console.log(`wrote ${back.length} chars to ${outPath}`);
console.log(back);
