# Trial log — makefun-misheard-speaker

- Competition: `u-kiencx-sorry-i-heard-that-wrong-1858c729` ("Sorry, I Heard That Wrong")
- Prize: $2 (1st $0.91 / 2nd $0.64 / 3rd $0.45). Deadline: 26 Nov 2026 22:50 WITA (14:50 UTC).
- Gate: single line, 1–140 characters. Judge: humour → freshness → "sounds like the device itself".
- Kit: fresh download from `/c/<slug>/kit`, bundle_sha256 `5fffd6054323f63a9408a6d2de561dbca3c960961ac4cbbf287198f0ea1b8437` — matches the live API.
- Field at research time: 549 submissions / 352 unique titles (detail endpoint; grows fast, re-measure live before submit).

## Entry

> Sorry, I got every word right. I just did it for your neighbour.

- Length: 64 characters (Python `len()`), inside the 1–140 gate.
- Angle: the speaker heard every word right and did the right thing for the
  wrong person. The field is saturated with misheard-command pairs
  ("sorry heard" 93, "dim lights" 9, "set timer" 9); this entry is not a
  misheard command at all. Dup-checks: "every word" 0, "got it right" 0,
  "did it for" 0, "wrong person" 0, "for your" 0. The only neighbour-adjacent
  entries are "wake the neighbours" (noise) and "told your neighbours three
  white lies" (leak) — different mechanisms. No batch-9 own entry overlaps.
- Rejected candidates: "Sorry, I heard 'I love you' as 'I love Hugh.' Hugh
  sends his regards." (69 kar) — the judge brief explicitly penalises
  "the obvious misheard song title or misheard name", so a name pun is a
  losing angle. "Sorry, I heard your secret. I have told the group chat."
  (55 kar) — same leak family as the "white lies to neighbours" entry.

## Trials

| v | change | bundle (bytes / sha256) | check | notes |
|---|--------|-------------------------|-------|-------|
| 1 | initial main.ts + README + LICENSE + owner.json | — | — | local run below |

## Local run (v1)

- `OUTPUT_DIR=/tmp/out node main.ts` → writes 64 chars to entry.txt (see below).
