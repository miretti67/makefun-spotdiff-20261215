[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/miretti67/makefun-spotdiff-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/miretti67/makefun-spotdiff-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Odd Pair

Hunt for 119 differences across twelve illustrated postcards. Start with seven changes at the Lantern Night Market, dive for a missing pearl, and meet a sleepy fox in the Midnight Library. The Lantern Harvest Fair closes the campaign with twelve changes and a 96-second Classic clock. Each scene has original SVG artwork and a Web Audio music loop.

Choose Chill for extra time and penalty-free misses, Classic for a timed round, Expert for a shorter fuse and one hint, or Zen for an untimed hunt. Quick finds build a ×5 combo and each timed find adds four seconds. Review the paired detail crops in your ledger after each win.

Finish a scene to unlock the next, or switch on **Play any scene** on the shelf. The Daily Challenge chooses a scene and a subset of its changes at midnight UTC. Daily streaks, stars, best scores and preferences are saved in this browser when local storage is available.

## Run it

Open `game/index.html` in Chrome or run `node serve.ts` and open http://localhost:8080. No install or build step is needed.

Click a change in either picture. Use the arrow keys to aim, Shift to move faster, Tab to switch sides, and Space or Enter to mark a spot. Hold L or click Loupe for paired magnification. H shines the hint lamp, M toggles sound, P pauses and R retries. Choose a postcard with 1–9 or 0 on the shelf. Press N after a win to continue.

Build the submission locally with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Verify

- `node tools/verify-differences.mjs` checks the artwork variants, spacing, hit tests, scoring, modes and daily rotation.
- `node tools/verify-visible-art.mjs` renders each scene in Chrome with one change removed at a time and checks for visible differences inside its hit area.
- `node tools/keyboard.mjs` navigates the screens and solves a hunt using only the keyboard.
- `node tools/play-through.mjs` plays all twelve scenes over local files and a temporary localhost server. It uses Chrome and the local Playwright installation configured in `tools/browser.mjs`.
- `node tools/capture-screenshots.mjs` plays the game and saves lossless 2560×1440 previews in `out/preview/`. FFmpeg downsamples them with Lanczos and encodes the four submission JPEGs.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
