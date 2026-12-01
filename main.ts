import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Exhibit 7B: a 2026 robot vacuum, a disc-shaped domestic servant that roamed floors by touch, swallowed dust and stray socks, and regularly required rescue from beneath the sofa it was hired to clean.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to /output/entry.txt`);
