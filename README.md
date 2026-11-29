# The World in One Day — Saturday 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/cloudberry08/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/cloudberry08/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

make.fun bounty [`news-image-20261128`](https://make.fun/bounty/news-image-20261128): sum up one day's world news in one image.

## What this is

A newspaper front page, 1024×1024, rendered from `facts.json` and shipped as
`entry.png`. 42 stories (13 illustrated cards + 29 sourced one-liners),
11 regions, 43 sources. Every story happened or was first reported on
Saturday 28 November 2026, any time zone; times are in UTC. Items from other
days (Pacific Archer Thu 26, Nizhyn Fri 27, Black Friday Fri 27, Spain Sun 29,
MSF Gaza strike Fri 27, OpenAI countersuit Fri 27, and more) are listed in
the DATE CHECK box at the foot of the page, not as stories.

Badges: OFFICIAL (an authority's word), CONFIRMED (2+ outlets), REPORTED
(witnesses or one outlet), CLAIM (one side, unverified). The four biggest
cards carry a red "WHY IT MATTERS" line.

## How it was built

- `facts.json` — every number, time, badge and source on the page, each item
  verified against two independent outlets dated 28 Nov 2026 (or, for the
  Magway school strike, an attack on Thu 26 whose toll was first reported
  Sat 28 — the date is printed on the line).
- `../build-v3.py` — reads `facts.json`, writes `../page-v3.html`. Kept
  outside the repo so the shipped tree holds only the entry.
- Rendered with headless Chrome at exactly 1024×1024, then palette-quantized
  to 256 colours (141,632 bytes — flat art, no visible loss; text checked
  at 2×–3× zoom).
- `main.ts` — Node 22, standard library only. It copies the shipped
  `entry.png` byte-for-byte to `MAKEFUN_OUTPUT_DIR` (default `/output`),
  after checking the PNG magic bytes and the 1 MiB cap. No network, no
  randomness: two runs produce identical bytes.

## Verify

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
sha256sum /tmp/out1/entry.png /tmp/out2/entry.png entry.png
# all three: 9c4e6b51d575b792d999c34ea78f4a32659e6ddfa64211137461c93a1f1d612f
```

## Files

- `entry.png` — the entry (1024×1024, 141,632 bytes)
- `main.ts` — the program (copies `entry.png` to `/output/entry.png`)
- `facts.json` — the verified story data behind the page
- `README.md`, `LICENSE`, `.makefun/owner.json` (payout wallet)
- `REPORT.md` — leader analysis, self-judge results, verification log
