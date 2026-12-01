# The agent builds a game from one prompt — Snake

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/wantorieta15/game-from-one-prompt-akun1/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/wantorieta15/game-from-one-prompt-akun1/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
($100, top 50 share the rewards).

## The video

A 20-second vertical clip (1080×1920, 30 fps):

1. **The prompt** — one line: *"Build me a classic Snake game — green snake,
   red food, score counter, arrow keys — in one HTML file."*
2. **The agent working** — the build, step by step, in a terminal.
3. **The finished game, really running** — Snake played live in a browser,
   captured frame by frame from headless Chromium.
4. **The end card** — make.fun's official referral end card (9:16, from the
   press pack), with referral code `hc4nshf3`.

The video is `video-game-from-one-prompt-akun1.mp4` in this repository.

## The game

The prompt's game is real: `snake.html` is a single-file Snake — green snake,
red food, score counter, arrow-key (and WASD) controls, a deterministic
autoplay so it can demo itself. Open it in any browser and play.

## The post

The video is posted natively on X from the public account `@wantorieta15`,
with the bounty line and the play code `makefun-radio-kayak-stream` in its
text. `POST.json` at the repository root names the post's address; `main.ts`
(Node 22, standard library only) copies it to `/output/POST.json`.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## License

MIT — see [LICENSE](LICENSE).
