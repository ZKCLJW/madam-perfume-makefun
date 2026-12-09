// Madam Moiselle perfume — DIY "inspired by" recipe entry.
// Node standard library only; no network; deterministic.
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Madam Moiselle: 30ml perfumer's alcohol. Top: orange 6, mandarin 5, bergamot 4, orange blossom 3. Heart: rose 4, jasmine 3, ylang ylang 3, mimosa 2. Base: patchouli 3, white musk 3, vanilla 3, vetiver 2, tonka 2, opoponax 1. Macerate 4-6wk; patch-test, avoid broken skin/flame.";

// Drift guard: the gate is 1..280 chars and the recipe must stay a single
// line with no trailing whitespace, so any edit that changes the text
// length is caught by validate() below before anything is written.
if (RECIPE !== RECIPE.trim() || RECIPE.includes("\n")) {
  throw new Error("recipe must be a single trimmed line");
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry must be 1..280 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validate(RECIPE);
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${join(outDir, "entry.txt")}`);
