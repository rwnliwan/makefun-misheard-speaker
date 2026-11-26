# makefun-misheard-speaker

Entry for the make.fun competition **Sorry, I Heard That Wrong** — a
one-line apology from a smart speaker to its owner.

[![Bounty](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729.svg)](https://make.fun/c/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Rank](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/rwnliwan/makefun-misheard-speaker/rank.svg)](https://make.fun/c/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Reward](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/rwnliwan/makefun-misheard-speaker/reward.svg)](https://make.fun/c/u-kiencx-sorry-i-heard-that-wrong-1858c729)

## The entry

> Sorry, I got every word right. I just did it for your neighbour.

(64 characters — the gate allows 1–140.)

## The angle

The field is full of misheard-command pairs ("sorry, I heard 'play /
order / dim / set timer' as ..."). This entry flips the premise: the
speaker heard every word correctly and did the right thing — for the
wrong person. The apology is for the consequence, not the hearing.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`, validating
the 1–140 character gate first. Run it locally with:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
