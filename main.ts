// makefun-misheard-speaker — entry for "Sorry, I Heard That Wrong"
// (make.fun competition u-kiencx-sorry-i-heard-that-wrong-1858c729).
//
// The program writes one text to /output/entry.txt: the apology a smart
// speaker gives its owner after mishearing them. Gate: 1-140 characters.
//
// The joke's angle: the speaker did NOT mishear anything. It heard every
// word right — and then did the right thing for the wrong person. The
// field is saturated with "sorry, I heard 'play/order/dim/set timer' as
// ..." misheard-command pairs (93x "sorry heard", 9x "dim lights", 9x
// "set timer"); this entry sidesteps the whole family by making the
// failure one of beneficiary, not of hearing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Sorry, I got every word right. I just did it for your neighbour.";

const MAX_CHARS = 140;

function main(): void {
  const text = ENTRY.trim();
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
