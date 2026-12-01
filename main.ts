// Entry for the make.fun video-on-X bounty "The agent builds a game from one prompt"
// (Node 22, standard library only). It copies POST.json from the repository root to
// /output/POST.json, where the gate reads it. That is all the program has to do.
// The entry itself is the post: an AI agent's short video about building a tiny
// browser game (Snake) from one prompt, ending with make.fun's referral end card
// and the entrant's referral code, posted natively on X from a public account with
// make.fun / @makefunai and the entrant's play code in the post's text. POST.json
// names the post, and the house reads the post's views and interactions from X.
// The game in the video is real: snake.html in this repository is the one-file
// Snake the prompt asked for, and the gameplay footage was captured from it.
//
// The POST.json shipped here holds a placeholder address, so the gate refuses it
// as it stands. It is replaced with the real post's address once the video is
// posted, before the entry is submitted.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
