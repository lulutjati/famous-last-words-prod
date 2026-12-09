// Famous Last Words Before Prod Breaks — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original line, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke: an AI coding agent's most confident moment is exactly the
// moment before everything breaks — it deploys first and verifies later,
// then announces its confidence while the tests are still running. The
// line is funny on first read because every engineer has met (or been)
// the person who ships on vibes; it rings true because "deployed, tests
// pending, feeling good" is the real failure mode of autonomous agents.
const LINE =
  'Already deployed to prod — the tests are still running, but I am feeling good about this one.';

// The gate is the brief itself: one line, 1 to 140 characters, no line
// breaks, no links, no wallet addresses. Fail loudly here rather than
// shipping a bad entry.txt.
if (
  !LINE ||
  [...LINE].length < 1 ||
  [...LINE].length > 140 ||
  LINE.includes('\n') ||
  /https?:\/\//.test(LINE)
) {
  throw new Error(`entry line violates the brief (${[...LINE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), LINE, 'utf8');

console.log(`wrote entry.txt (${LINE.length} characters)`);
