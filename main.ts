// Velvet Espresso Lobby — a vanilla-coffee room scent recipe.
// Revised after review: one vanilla form only (a pod, for a repeatable
// result), "crack half" spelled out as half the beans, and the simmer
// defined by its bubbles. Coffee leads, vanilla rounds it, cardamom
// and orange peel lift it so it reads as a hotel lobby, not a mug of
// sweet coffee. Room scent only, no solvents, nothing for skin.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Velvet Espresso Lobby (room scent only, never on skin)",
  "You need: 750 ml water, 40 g whole coffee beans, 1 vanilla pod, 15 g dark brown sugar, 5 g cocoa powder, 3 cardamom pods, 2 orange-peel strips with no white pith, 1 g fine salt.",
  "1. Toast beans dry 2 minutes, shaking, until glossy; crack half the beans (20 g) with a mug base, leave the rest whole.",
  "2. Split and scrape the vanilla into the water; add pod, beans, sugar, cocoa, bruised cardamom, peel, salt. Simmer uncovered 18 minutes at tiny bubbles; never boil.",
  "3. Strain into a heatproof bowl where air moves gently; top up with 100 ml hot water after an hour.",
  "Scent: warm espresso in vanilla cream, dark caramel and cocoa below, cardamom-orange sparkle above — plush, calm, expensive.",
].join("\n");

const chars = [...recipe].length;
if (chars < 1 || chars > 800) {
  throw new Error(`recipe out of bounds: ${chars} chars (gate is 1-800)`);
}
for (const token of ["750 ml", "40 g", "vanilla", "18 minutes", "room scent only"]) {
  if (!recipe.includes(token)) throw new Error(`missing ${token}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);
console.log(`${chars} chars`);
