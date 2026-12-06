# Notes — hundred-play-pitch

Bounty: ["The Hundred-Play Pitch Jam"](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) ($2, 10 places, closes 8 Dec 2026 23:35 WIB). Free entry, no fee.

## Entry (exactly four lines, 63 words, 373 characters — limits 120 words / 800 chars)

> Name: The Last Vending Machine
> Hook: You are the last vending machine on Earth, and every snack you dispense rewrites a stranger's fate.
> Core loop: In your first 30 seconds you pick one of three snacks to vend, then watch that stranger's story branch.
> Why replay: Every run restocks a different random inventory with new strangers, new stories, and endings still to unlock.

## Why this pitch

The judge weighs replayability first, then originality, clarity and
buildability as a small game. The pitch leads with a premise nobody else has
(a vending machine as protagonist), the core loop is playable in 30 seconds
(pick a snack, watch a story branch), and replayability is structural: a
random inventory plus new strangers and endings each run, not a level
generator bolted on. It is buildable as a tiny narrative game — one screen,
three choices, branching text.

## Run

`node main.ts` writes the entry deterministically to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(or `/output/entry.txt` when unset), with no trailing newline so the counted
length is exactly the pitch itself. The program validates the four-line shape,
the 800-character cap and the 120-word cap before writing.
