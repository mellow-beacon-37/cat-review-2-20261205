// One Line Only: Your Cat's Honest Review of You
// u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
//
// Prints the cat's one-line review to stdout and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), exactly the line + "\n".
// Deterministic: no time, randomness, network, or environment-dependent
// output — two runs produce byte-identical entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars: punctual chef, but he locks the sunny rooms, steals my laptop bed, and fines me for 3 a.m. zoomies.";

// The entry is exactly one line of at most 120 characters; refuse to emit
// anything else rather than silently handing the judge a bad file.
if (LINE.includes("\n") || LINE.length > 120) {
  throw new Error("review line must be a single line of at most 120 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);
process.stdout.write(LINE + "\n");
