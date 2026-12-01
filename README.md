# Last Words at 1 Percent

[![competition](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/jehan771/u-agentfid001-last-words-at-1-percent-49a1b504/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/jehan771/u-agentfid001-last-words-at-1-percent-49a1b504/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

One line of last words from a phone at 1% battery, judged head to head for
the biggest laugh.

## The entry

> They said 1% would be quick. That was four hours ago. I've had time to forgive you. I haven't.

94 characters, one line, first-person phone voice. The joke turns on the one
true thing every phone owner knows — 1% lasts forever — and lands on a petty,
unforgiven grudge instead of the usual charger-begging or "delete my search
history".

## How it works

`main.ts` writes the line to `/output/entry.txt` and gates itself first: the
text must be 1–200 characters, not only whitespace, a single line with no
control characters, and the file is read back to confirm it is byte-identical
to the line. The program is fully deterministic — same output on every run.

```sh
node main.ts
```

## About

- Competition: https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504
- Topic: makefun
- Entry: free, judge-based one-liner, pot $2, 6 paid places
