// Entry for make.fun's daily Boost X bounty (Node 22, standard library only).
// The entry is the four quote posts listed in POSTS.json; this program's only
// job is to copy POSTS.json from the repository root to /output, byte for
// byte, and exit 0. It runs twice in the grader and must write the same
// bytes both times, so it does nothing time- or network-dependent.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log('POSTS.json copied to ' + join(OUTPUT_DIR, 'POSTS.json'));
