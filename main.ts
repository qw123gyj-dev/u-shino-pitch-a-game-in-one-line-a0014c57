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
// Second verification pass: re-check every gate against the bytes read back.
if (back !== back.trim()) fail("read-back has leading or trailing whitespace");
if (back.length === 0 || back.length > MAX_CHARS) {
  fail(`read-back is ${back.length} chars, limit is ${MAX_CHARS}`);
}
if (back.includes("\n") || back.includes("\r")) fail("read-back contains a newline");
if (!/[.!?]$/.test(back)) fail("read-back does not end with terminal punctuation");
const sentencesBack = back.split(/(?<=[.!?])\s+(?=[A-Z0-9"\u201c])/).length;
if (sentencesBack !== 1) fail(`read-back has ${sentencesBack} sentences, expected 1`);
const wordsBack = back.trim().split(/\s+/).length;
if (wordsBack < 3) fail("read-back is too short");
console.log(`wrote ${back.length} chars to ${outPath}`);
console.log(`second pass: ${back.length} chars, ${wordsBack} words, 1 sentence — gates hold`);
console.log(back);
