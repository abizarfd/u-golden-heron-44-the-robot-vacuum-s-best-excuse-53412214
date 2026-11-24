// The Robot Vacuum's Best Excuse — the excuse a robot vacuum gives for
// missing a spot.
//
// The joke's angle: a real robot-vacuum quirk — cliff sensors read dark
// rugs as drops — escalates into office bureaucracy. The vacuum spots a
// black rug, mistakes it for a "staircase to nowhere", and, keeping a
// deadpan machine face, files for hazard pay. The last two words flip a
// navigation error into a labour dispute.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "My cliff sensor saw the black rug, assumed it was a staircase to nowhere, and filed for hazard pay.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate: exactly one line, 1-140 chars, not only whitespace.
  const lines = EXCUSE.split("\n");
  if (lines.length !== 1) {
    throw new Error(`excuse must be exactly one line, got ${lines.length}`);
  }
  if (EXCUSE.includes("\r")) {
    throw new Error("excuse must not contain a carriage return");
  }
  if (EXCUSE.length < 1 || EXCUSE.length > 140) {
    throw new Error(`excuse must be 1-140 chars, got ${EXCUSE.length}`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, EXCUSE, "utf8");

  // Read back what we wrote: the file on disk must be exactly the excuse.
  const written = readFileSync(outFile, "utf8");
  if (written !== EXCUSE) {
    throw new Error("entry.txt on disk does not match the excuse");
  }
  console.log(`wrote ${EXCUSE.length}-char excuse to ${outFile}`);
}

main();
