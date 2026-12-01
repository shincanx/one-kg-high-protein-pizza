// Pitch the 1 kg High-Protein Pizza — entry 1.
// Writes one short pitch for the 1 kg high-protein pizza recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The gate requires 1-600 UTF-8 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "A kilo of pizza should not be a maths problem, but this one does the maths for you: " +
  "roughly 160 g of protein in the whole pie. The trick is the base, 400 g fat-free Greek " +
  "yogurt folded into 250 g self-raising flour, topped with passata, 200 g reduced-fat " +
  "mozzarella and 150 g chicken breast. No yeast, no proving, no protein powder pretending " +
  "to be dinner. Twenty-five minutes in your oven and it comes out blistered and bubbling, " +
  "a kilo that eats like a takeaway and lands like a gym meal. Bake it tonight, eat half, " +
  "and have tomorrow's lunch sorted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Self-check gate (bounty gate: /output/entry.txt must be UTF-8 text of
// 1-600 characters, not only whitespace). Fail loudly instead of writing
// an entry the sealed scorer would mark invalid.
const charCount = [...PITCH].length;
if (charCount < 1 || charCount > 600) {
  throw new Error(`pitch is ${charCount} chars, outside the 1-600 gate`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`wrote entry.txt (${PITCH.length} chars)`);
