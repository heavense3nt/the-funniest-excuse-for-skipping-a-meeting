// The Funniest Excuse for Skipping a Meeting — make.fun entry #325.
//
// Writes a single line, the funniest excuse for skipping a meeting,
// to /output/entry.txt (the directory given by MAKEFUN_OUTPUT_DIR).
// Node 22, no external dependencies, fully deterministic: the same
// bytes are written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My neighbour's parrot learned my voice and has been accepting my meetings for me, so I've been double-booked by a bird.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
