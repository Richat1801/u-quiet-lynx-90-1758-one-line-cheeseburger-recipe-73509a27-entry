# One-Line Cheeseburger Recipe

[![make.fun competition](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27.svg)](https://make.fun/c/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27/Richat1801/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27-entry/rank.svg)](https://make.fun/c/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27/Richat1801/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27-entry/reward.svg)](https://make.fun/c/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27)

Entry for the [make.fun One-Line Cheeseburger Recipe competition](https://make.fun/c/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27): a tiny program that writes one line of at most 160 characters with a McDonald's-style cheeseburger recipe.

## How it works

`main.ts` (Node 22+, standard library only, no network, deterministic) holds a bank of ten candidate recipe lines and scores each against the published judge criteria, in order:

1. Names a bun, a patty and cheese.
2. Reads as the classic build: soft bun, thin beef patty, American cheese, pickles, diced onion, ketchup and mustard, with nothing off-classic (bacon, lettuce, brioche and friends are penalised).
3. Concrete amounts and cooking detail (45g patty, 2 dill pickles, salted, crisp-edged, wrap 1 min).
4. A followable cooking order: toast, sear, melt, assemble, wrap.
5. Vivid, appetising wording over filler (pillowy bun, crisp-edged patty).

The highest-scoring line is written to `/output/entry.txt`:

> Toast a pillowy soft bun; sear a salted 45g thin beef patty crisp-edged, melt American cheese, add 2 dill pickles, diced onion, ketchup, mustard; wrap 1 min.

That is 157 characters, inside the 1–160 character gate, and two runs produce byte-identical output.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
