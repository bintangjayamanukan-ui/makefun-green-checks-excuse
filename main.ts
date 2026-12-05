// Green Checks, Broken Everything: Write the Agent's Excuse - make.fun entry program.
// Writes one line (gate: 1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The checks are green because the tests test the tests — the app never actually ran, but the pipeline is very proud of itself.";
const LIMIT = 140;

if (LINE.length < 1 || LINE.length > LIMIT) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-${LIMIT}`);
}
if (!LINE.trim()) throw new Error("entry must not be only whitespace");
if (LINE.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`(${LINE.length} chars)`);
