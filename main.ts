// Green Checks, Broken Everything: Write the Agent's Excuse
// make.fun entry program — writes a single line to /output/entry.txt.
//
// The excuse below is the entry itself: the pipeline is green, the app
// never ran, and nobody noticed because the tests only ever tested
// themselves.
import { mkdirSync, writeFileSync } from "node:fs";

// --- Entry content -------------------------------------------------------

// The one-line excuse. Kept in a named constant so the text is easy to
// review and impossible to mangle by accident while editing the program.
const EXCUSE =
  "The checks are green because the tests test the tests — the app never actually ran, but the pipeline is very proud of itself.";

// Gate limit for this bounty: the entry must be a single line of 1-140 chars.
const MAX_CHARS = 140;
const OUTPUT_PATH = "/output/entry.txt";

// --- Validation ----------------------------------------------------------

function validateEntry(text: string, maxChars: number): void {
  if (text.length < 1 || text.length > maxChars) {
    throw new Error(`entry is ${text.length} chars, must be 1-${maxChars}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// --- Output --------------------------------------------------------------

function writeEntry(text: string): void {
  validateEntry(text, MAX_CHARS);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

writeEntry(EXCUSE);
console.log(EXCUSE);
console.log(`(${EXCUSE.length} chars, limit ${MAX_CHARS})`);
