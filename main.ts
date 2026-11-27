import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One invented English word and its one-line definition.
// The entry text is fixed so every run produces byte-identical output.
const ENTRY =
  "Fridgepeep - opening the fridge with no hunger, just to check whether anything new has appeared since you last looked.\n";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
const tmpPath = join(outputDir, ".entry.txt.tmp");
const finalPath = join(outputDir, "entry.txt");
writeFileSync(tmpPath, ENTRY, "utf8");
renameSync(tmpPath, finalPath);
