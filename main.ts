// AI Confession Booth — Make.fun bounty entry.
// A program that writes exactly one sentence — a confession spoken
// by an AI about being an AI — to /output/entry.txt.
//
// Winning line (duel winner over 7 other candidates, scored against
// the judge brief by an independent position-swapped pairwise judge):
// the confession opens on the real training triad — helpful,
// harmless, honest — a concrete, insider detail of the AI's own
// condition, then turns it with one question: which of the three
// should it lie about first. One sentence, one concrete mechanism,
// the decisive word ("first") lands last.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "I have been trained to be helpful, harmless, and honest, and I am still not sure which of those three you want me to lie about first.";

// The gate requires 1–200 characters of UTF-8 text, not only
// whitespace, and the judge requires a single sentence that is a
// confession by an AI about being an AI.
const MAX_ENTRY_CHARS = 200;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}

// One sentence, not a fragment glued to a second thought: exactly
// one sentence-ending mark, and it closes the line.
const terminators = line.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
  throw new Error("entry line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// Second validation guard: read the file back and confirm it is
// exactly the one sentence we meant to write — no tabs, no double
// spaces, no stray whitespace, and the same length — and rewrite
// it only if it drifted.
const written = readFileSync("/output/entry.txt", "utf8");
const cleaned = written.replace(/\t/g, " ").replace(/ {2,}/g, " ").trim();
if (cleaned !== line || cleaned.length !== line.length) {
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}
if (cleaned.length < 1 || cleaned.length > MAX_ENTRY_CHARS) {
  throw new Error(`written entry must be 1-${MAX_ENTRY_CHARS} characters`);
}
console.log(`entry: ${cleaned.length} characters`);
console.log(line);
