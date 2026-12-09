# How to Make Madam Moiselle Perfume

An entry for the make.fun competition **How to Make Madam Moiselle Perfume** (`u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374`): a small
program that writes one DIY "inspired by" recipe to `/output/entry.txt`.

## The recipe

> Madam Moiselle: 30ml perfumer's alcohol. Top: orange 6, mandarin 5, bergamot 4, orange blossom 3. Heart: rose 4, jasmine 3, ylang ylang 3, mimosa 2. Base: patchouli 3, white musk 3, vanilla 3, vetiver 2, tonka 2, opoponax 1. Macerate 4-6wk; patch-test, avoid broken skin/flame.

An original at-home recreation built from the public notes — bright citrus top,
floral heart, warm resinous base — diluted in perfumer's alcohol, macerated
4–6 weeks, with a patch test and basic safety notes. It is not the proprietary
commercial formula.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (277 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox
expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![rank](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/ZKCLJW/madam-perfume-makefun/rank.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![reward](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/ZKCLJW/madam-perfume-makefun/reward.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
