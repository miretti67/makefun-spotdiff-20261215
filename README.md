[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/miretti67/makefun-spotdiff-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/miretti67/makefun-spotdiff-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Odd Pair

Find **119 differences across 12 scenes**. Start at the Lantern Night Market, dive for a missing pearl at the Coral Reef Aquarium, and visit a sleepy fox in the Midnight Library. Each postcard has original SVG artwork and a Web Audio music loop.

![Coral Reef Aquarium midway through a Classic hunt, with five finds marked in both pictures](screenshots/1-hunt.jpg)

## Play locally

Open `game/index.html` directly in Chrome. To serve the same game over HTTP, run `node serve.ts` from the repository root with Node 24 and open [localhost:8080](http://localhost:8080). The game runs offline without an install or build step.

Click or tap a difference in either picture to ring it on both. Finish a hunt to unlock the next scene and review the [illustrated ledger](screenshots/4-win.jpg). To explore freely, turn on **Play any scene** on the [shelf](screenshots/3-select.jpg).

The **Daily Challenge** picks a scene and a subset of its differences at midnight UTC. Win in any mode on consecutive days to grow your streak. Replaying the same day can improve your score and counts only once toward the streak. Progress, preferences, stars and scores stay in this browser when local storage is available.

## Four modes

| Mode | Starting time | Hints | Penalty per miss |
| --- | --- | --- | --- |
| Chill | Twice Classic | 3 | None |
| Classic | 150 seconds in scene 1 down to 96 in scene 12 | 3 | 6 seconds and 150 points |
| Expert | 65% of Classic, rounded | 1 | 10 seconds and 300 points |
| Zen | Untimed | 3 | 150 points |

Each timed find adds four seconds. Chain finds within eight seconds to build a ×5 combo. A miss breaks the chain except in Chill. Finish a timed hunt without hints and with at most two counted misses to earn three stars. Zen awards up to two.

## Controls

| Action | Input |
| --- | --- |
| Aim and mark | Arrow keys, hold Shift for larger steps, then Space or Enter |
| Move between panels | Tab or Shift+Tab |
| Compare details at 2× | Hold L or toggle **Loupe** and move the pointer or keyboard cursor |
| Light up a region on both panels | H or **Hint** costs 250 points. [See the lamp and loupe together](screenshots/2-hint.jpg) |
| Pause or resume | P or Escape during a hunt. Pause also offers volume, music and motion controls |
| Mute or unmute | M |
| Retry or continue | R to retry, N after a win to continue |
| Pick an unlocked scene | Arrow keys and Enter on the shelf. Home and End jump to the first and last available cards. Keys 1–9 and 0 open scenes 1–10 |

The matching glints stay clear of the differences and switch off with reduced motion.

## Verify

Run these commands from the repository root. The browser checks use Chrome and Playwright Core at the local paths in `tools/browser.mjs`.

- `node tools/verify-differences.mjs` checks artwork variants, spacing, glint clearance, hit tests, scoring, modes and daily rotation.
- `node tools/verify-visible-art.mjs` renders each scene with one change removed at a time and checks for visible pixels inside its hit area.
- `node tools/keyboard.mjs` navigates the screens and solves a hunt using only the keyboard.
- `node tools/play-through.mjs` clicks all 119 changes over both local files and a temporary localhost server. It checks every win screen, glint timing, reduced motion, saved progress and Daily play, and fails on browser errors or non-local requests.

## Capture and build

Run `node tools/capture-screenshots.mjs` to replay the campaign with a controlled clock and save four 2560×1440 PNGs in `out/preview/`. FFmpeg uses Lanczos scaling to produce 1280×720 JPEGs of at most 235,000 bytes each in `screenshots/`.

Run `MAKEFUN_OUTPUT_DIR=out node main.ts` to package the game, screenshots and `out/dossier.json`. The dossier limits its source excerpt to 163,840 bytes. The complete playable files are in `out/game/`.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
