// One-Line Cheeseburger Recipe (make.fun, <=160 chars)
// A small bank of candidate lines is scored against the published judge
// criteria, in order: (1) bun + patty + cheese named, (2) classic build
// (soft bun, thin beef, American cheese, pickles, diced onion, ketchup,
// mustard, nothing off-classic), (3) concrete amounts / cooking detail,
// (4) followable cooking order, (5) vivid appetising words over filler.
// The highest scorer is written to /output/entry.txt. Deterministic,
// standard library only, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";

const CANDIDATES: string[] = [
  "Toast a soft bun, sear a thin beef patty, melt American cheese on it, add pickles, diced onion, ketchup and mustard, then close and eat hot.",
  "Sear a 45g beef patty thin and salty, melt American cheese over it, stack in a toasted soft bun with 2 pickles, diced onion, ketchup and mustard.",
  "Griddle a thin salted beef patty, drape it in American cheese, and tuck it into a soft toasted bun with pickles, diced onion, ketchup and mustard.",
  "On a pillowy toasted bun: ketchup, mustard, diced onion, 2 dill pickles, a sizzling 45g thin beef patty and a slice of melted American cheese.",
  "Toast the soft bun, smash 45g beef thin on a hot griddle with salt and pepper, melt American cheese on top, add pickles, onion, ketchup, mustard.",
  "A classic: soft bun, thin beef patty, American cheese, pickles, diced onion, ketchup and mustard, hot and melty in every bite.",
  "Sear 45g beef thin till crisp-edged, melt American cheese over it, slide onto a toasted soft bun with ketchup, mustard, diced onion and 2 pickles.",
  "Warm a soft plain bun, cook a thin beef patty well done, top with American cheese, pickles, diced onion, a squirt of ketchup and mustard, serve at once.",
  "Toast a soft bun; griddle a 45g thin beef patty with salt, melt American cheese over it, then add 2 pickles, diced onion, ketchup and mustard and wrap briefly.",
  "Toast a pillowy soft bun; sear a salted 45g thin beef patty crisp-edged, melt American cheese, add 2 dill pickles, diced onion, ketchup, mustard; wrap 1 min.",
];

// Words that break the classic resemblance (criterion 2).
const OFF_CLASSIC = [
  "bacon", "lettuce", "tomato", "mayo", "brioche", "cheddar", "avocado",
  "egg", "mushroom", "bbq", "jalapeno", "swiss", "blue cheese", "truffle",
];

// Concrete / vivid signals (criteria 3 and 5).
const DETAIL = [
  "45g", "pickles", "slice", "salt", "pepper", "hot", "crisp",
  "sizzling", "melted", "melty", "pillowy", "toasted", "dill",
];
const VERBS = ["toast", "sear", "griddle", "melt", "smash", "warm", "cook", "wrap"];

function has(line: string, word: string): boolean {
  return line.toLowerCase().includes(word);
}

function score(line: string): number {
  if (line.length === 0 || line.length > 160) return -Infinity;
  let s = 0;
  // 1. On subject: bun, patty, cheese.
  for (const w of ["bun", "patty", "cheese"]) if (has(line, w)) s += 20;
  // 2. Classic build, nothing off-classic.
  for (const w of ["soft", "thin", "beef", "american cheese", "pickle",
                   "diced onion", "ketchup", "mustard"]) {
    if (has(line, w)) s += 10;
  }
  for (const w of OFF_CLASSIC) if (has(line, w)) s -= 25;
  // 3 + 5. Amounts, cooking detail, appetising words.
  for (const w of DETAIL) if (has(line, w)) s += 3;
  if (/\d/.test(line)) s += 5;
  // 4. Followable order: a cooking verb early, assembly after it.
  for (const w of VERBS) if (has(line, w)) s += 2;
  // Use the line well without padding: reward a fuller line a little.
  s += Math.min(line.length, 160) / 100;
  return s;
}

const ranked = CANDIDATES
  .map((line) => ({ line, points: score(line) }))
  .sort((a, b) => b.points - a.points);

const winner = ranked[0].line;
if (winner.length > 160) throw new Error("winner over 160 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner, "utf8");
console.log(`${winner.length} chars, score ${ranked[0].points.toFixed(2)}: ${winner}`);
