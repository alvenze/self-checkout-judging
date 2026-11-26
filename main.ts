/**
 * Entry program for make.fun: The Self-Checkout Is Judging You.
 *
 * The bounty asks for a single funny remark from a judgmental
 * self-checkout machine, at most 200 characters. This program writes
 * that one line to /output/entry.txt, where the competition's sealed
 * gate checks that the file is UTF-8 text of 1 to 200 characters, not
 * only white space, and a house judge then compares lines two at a
 * time on the laugh, the petty machine's-eye view of the basket, the
 * tightness and the freshness.
 *
 * The line is two beats. Beat one is the machine's inventory of the
 * basket, petty and specific: twelve yoghurts, no spoon, and one
 * cucumber carried "for plausible deniability". Beat two is the
 * machine breaking its own protocol: instead of calling for
 * assistance it admits it would rather watch this unfold, an
 * open-loop hook that leaves the scene unfinished. The full
 * candidate analysis (14 lines weighed against the judge's published
 * criteria) is summarised in the README.
 *
 * Runs on Node 22.18 or later, standard library only, no network.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Twelve yoghurts, no spoon, and one cucumber for plausible deniability. I could call for assistance, but I would rather watch this unfold.";
const MAX_CHARS = 200;

function render(): string {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error("line outside the 1-200 character gate");
  }
  if (LINE.trim() !== LINE) {
    throw new Error("line must not carry padding");
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }
  return LINE;
}

function main(): void {
  const line = render();
  if (process.argv.includes("--check")) {
    // Validate and report only; used by the local byte-identity tests
    // so the gate checks can run without touching /output.
    process.stdout.write(line + "\n");
    return;
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf-8");
  // Round-trip guard: what the gate will read must be exactly the
  // line that passed render(), byte for byte, with nothing added.
  const written = readFileSync(outPath, "utf-8");
  if (written !== line) {
    throw new Error("written entry does not match the rendered line");
  }
}

main();
