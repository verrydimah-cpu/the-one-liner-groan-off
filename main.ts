// The One-Liner Groan-Off — writes one original dad joke to /output/entry.txt.
// Contract (program/v1): the output directory comes from MAKEFUN_OUTPUT_DIR
// and defaults to "/output". Only the CONTENTS of that directory are cleared;
// the directory itself is never removed.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: the two setup puns ("branch out", "turn over a new leaf") come
// first so the biggest groan — "wasn't growing on him" — lands last.
const JOKE =
  "Our gardener quit to branch out and turn over a new leaf — he said the job just wasn't growing on him anymore.";

function main(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  mkdirSync(outputDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const entry of readdirSync(outputDir)) {
    rmSync(join(outputDir, entry), { recursive: true, force: true });
  }

  writeFileSync(join(outputDir, "entry.txt"), JOKE, "utf8");
}

main();
