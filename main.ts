import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Useless Invention Pitch Tank — one-line pitch, 194 characters.
// Named object: ShowerHead 360. Plain job: shower you.
// Failure: it sprays water everywhere except down, at you.
const ENTRY =
  "Investors, the ShowerHead 360: it sprays water everywhere except down, " +
  "at you, with enthusiasm. You will get wet eventually. Probably. " +
  "Seeking $55,000, the bathroom floor is already an investor.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 200
// characters, not only white space. Refuse to write a bad entry.
const text = ENTRY + "\n";
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars; gate needs 1-200`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
