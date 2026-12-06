import { writeFileSync, mkdirSync } from "node:fs";

// The joke: an agent treats a one-character typo like a structural
// engineering risk, so "checking it isn't load-bearing" justifies 45 tabs
// of due diligence before touching tab 46.
const line =
  "The typo was in tab 46. Tabs 1–45 were me checking the typo wasn't load-bearing.";

// The gate requires 1–200 characters of non-whitespace text on one line;
// refuse to write anything invalid instead of shipping a broken entry.
const text = line.trim();
if (text.length < 1 || text.length > 200 || text.includes("\n")) {
  throw new Error(`entry line invalid: ${text.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
