// main.ts — writes the one-line answer to /output/entry.txt.
// Entry for make.fun bounty "Apakah semua air sama?" (u-coral-stork-91-apakah-semua-air-sama-09b3382a).
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
// The gate counts the trimmed text; reject any hidden extra lines outright.
const lines = raw.split("\n").filter((l) => l.trim().length > 0);
if (lines.length !== 1) {
  throw new Error(`entry.txt must be exactly one non-empty line, got ${lines.length}`);
}
const text = lines[0].trim();
const chars = [...text].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
if (text.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text}`);
