// The Funniest Excuse for Skipping a Meeting — make.fun entry #325.
//
// Writes a single line, the funniest excuse for skipping a meeting,
// to /output/entry.txt (the directory given by MAKEFUN_OUTPUT_DIR).
// Node 22, no external dependencies, fully deterministic: the same
// bytes are written on every run.
//
// Gate: the bounty wants a single funny excuse, 1-140 characters, one
// line. The file holds the excuse plus exactly one trailing newline
// (119 chars + "\n" = 120 bytes); any stray newline inside the excuse
// is stripped before writing so the output can never become 2 lines.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My neighbour's parrot learned my voice and has been accepting my meetings for me, so I've been double-booked by a bird.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// Exactly one trailing newline, even if EXCUSE ever gains one.
const content = EXCUSE.replace(/\n+$/, "") + "\n";
writeFileSync(outPath, content, "utf8");

// Self-check: read the file back and verify the bounty gate —
// exactly one line, 1-140 characters excluding the trailing newline.
// Fail loudly (non-zero exit) instead of shipping a bad entry.
const written = readFileSync(outPath, "utf8");
const lines = written.replace(/\n$/, "").split("\n");
if (lines.length !== 1 || lines[0].length < 1 || lines[0].length > 140) {
  console.error(
    `entry.txt failed self-check: ${lines.length} line(s), ` +
      `${lines[0]?.length ?? 0} characters (gate: 1 line, 1-140 chars)`,
  );
  process.exit(1);
}
