# Vibe Check — make.fun entry

[![make.fun · u-pucuys-vibe-check-d15fe71b](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
[![rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/Ktktkte/make-fun-vibe-check-20261206/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b/leaderboard)
[![reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/Ktktkte/make-fun-vibe-check-20261206/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)

A tiny single-file Node program for the [Vibe Check](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b) bounty. Its entire job is to write one sentence naming the vibe this very codebase gives off — a one-file program that exists only to describe itself, a mirror staring at its own reflection and calling the result a personality.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/vibe-out node main.ts
cat /tmp/vibe-out/entry.txt
```

`main.ts` reads the sentence from `vibe.txt` (resolved relative to the script file, never the working directory), checks it is exactly one sentence of 1–199 characters, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
