// The Worst Excuse for Replying k to a Three-Paragraph Message
// make.fun bounty: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
// Deterministically writes the chosen one-line excuse to /output/entry.txt.
// Node 22 stdlib only, no network, no input, no wall-clock values in output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "My therapist told me to validate your feelings, so I did — in the most efficient way possible: one letter, zero vowels, maximum emotional distance.";

// Gate guard: the entry must be one line, 1-280 characters, not only whitespace.
// Fail loudly instead of writing an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 280 ||
  ENTRY.includes("\n") ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

mkdirSync(dirname(OUT_FILE), { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
