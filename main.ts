// The Most Honest Warning Label for Humans
// Writes one original warning label line to /output/entry.txt.
// The label: the most human contradiction of all — full knowledge,
// zero behaviour change. Kept to 12 words and 67 characters, inside
// the gate's 180-character, 25-word caps.
import { mkdirSync, writeFileSync } from "node:fs";

const label =
  "WARNING: Knows exactly what will happen next and will do it anyway.";

// Guard the gate: one line, at most 25 words, 1–180 characters.
const words = label.trim().split(/\s+/).length;
if (label.includes("\n") || words > 25 || label.length < 1 || label.length > 180) {
  throw new Error("Label breaks the one-line, 25-word, 180-character gate.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label + "\n", "utf8");
