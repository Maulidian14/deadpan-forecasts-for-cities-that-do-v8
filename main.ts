// Deadpan Forecasts for Cities That Do Not Exist — v8 entry generator.
// Writes the single forecast line to /output/entry.txt (gate: UTF-8, 1-160 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Good evening from Port Mirell, where the fog arrives at 6:04 sharp, stays eleven minutes, and leaves without saying goodbye to anyone, not even the lighthouse.";

// Gate guard: the sealed scorer only accepts 1-160 UTF-8 characters.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} violates the 1-160 char gate`);
}

// Output path is absolute per the competition gate; resolve it relative to
// this file's location so the program is independent of the working directory.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve("/output");
const outFile = resolve(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

console.log(`wrote ${outFile} (${ENTRY.length} chars) from ${here}`);
