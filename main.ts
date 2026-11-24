// "The Robot Vacuum's Best Excuse" — the one-liner a robot vacuum
// offers for the spot it never cleaned.
//
// The gag turns a genuine hardware quirk into workplace paperwork:
// cliff sensors treat dark rugs as sheer drops. Ours spots the black
// rug, concludes it is a "staircase to nowhere", and — with the
// unblinking composure of a machine — files a hazard-pay claim.
// Navigation error in, labour dispute out.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 140;

const EXCUSE =
  "My cliff sensor saw the black rug, assumed it was a staircase to nowhere, and filed for hazard pay.";

// Each rule the competition puts on the entry gets its own check so a
// failure names the rule that broke instead of a generic validation.
function checkSingleLine(text: string): void {
  const lines = text.split("\n");
  if (lines.length !== 1) {
    throw new Error(`excuse must be exactly one line, got ${lines.length}`);
  }
}

function checkNoCarriageReturn(text: string): void {
  if (text.includes("\r")) {
    throw new Error("excuse must not contain a carriage return");
  }
}

function checkLength(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`excuse must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
}

function validateExcuse(text: string): void {
  for (const check of [
    checkSingleLine,
    checkNoCarriageReturn,
    checkLength,
    checkNotBlank,
  ]) {
    check(text);
  }
}

function resolveEntryPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, "entry.txt");
}

function writeEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

// The file on disk has to be byte-for-byte the excuse, so read it back
// and compare before calling the run a success.
function verifyEntry(path: string, text: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== text) {
    throw new Error("entry.txt on disk does not match the excuse");
  }
}

function main(): void {
  validateExcuse(EXCUSE);
  const entryPath = resolveEntryPath();
  writeEntry(entryPath, EXCUSE);
  verifyEntry(entryPath, EXCUSE);
  console.log(`wrote ${EXCUSE.length}-char excuse to ${entryPath}`);
}

main();
