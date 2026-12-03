// Sell Sunscreen to a Vampire — a one-line entry for make.fun's
// "Sell Sunscreen to a Vampire".
//
// The pitch skips the usual coffin-and-garlic jokes and sells the one
// thing four centuries of undeath have actually cost him: a sunrise
// seen from the right side of the window. The pitch speaks to him
// directly — one tube of SPF 100, and tomorrow's sunrise is his: no
// ash, no scorching, just morning on his face. This program writes
// that single line to
// entry.txt in the output directory, then reads it back and warns on
// stderr if it ever strays outside the gate (1 to 199 characters,
// one line).
//
// The text never changes between runs: the grader executes the
// program twice and expects the same bytes, and a sales pitch that
// mutates overnight is a red flag even to a vampire.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Four hundred years of sunrises through a crack in the curtains, Count. One tube of SPF 100 and tomorrow's is yours — no ash, no scorching, just morning on your face.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");
writeFileSync(target, PITCH, "utf8");

const written = readFileSync(target, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 199) {
  console.error(`entry.txt holds ${chars} characters, outside the gate's 1-199`);
} else if (written.includes("\n") || written.trim() !== written) {
  console.error("entry.txt is not one clean line");
} else {
  console.error(`entry.txt handed in: ${chars} characters, one line`);
}
