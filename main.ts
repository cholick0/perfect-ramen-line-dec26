// Perfect ramen, one line: broth, noodles, seasoning, toppings, one trick.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const broth = "Simmer 750ml chicken-dashi with ginger, garlic, shiitake 15 min";
const seasoning = "season 2 tbsp soy, 1 tbsp mirin, 1 tsp chili oil";
const noodles = "boil fresh ramen 90 sec";
const toppings = "top jammy egg, scallion, nori";
const trick = "rub hot bowl with raw garlic";

const line = `${broth}; ${seasoning}; ${noodles}; ${toppings}—${trick}.`;

if (line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of <=200 chars, got ${line.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
