// The Friday Ship Lie-Off — make.fun entry (u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
// One file, a handful of typed literal fragments, one job: emit a single
// line, the most convincing lie a developer tells themselves right before
// shipping on a Friday.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SETUP: string = "It's Friday, the tests are green on my branch,";
const DEFLECTION: string = "and whatever breaks over the weekend";
const LIE: string = "is Monday-me's problem —";
const PUNCHLINE: string = "a totally different person.";

function renderLine(): string {
  return [SETUP, DEFLECTION, LIE, PUNCHLINE].join(" ");
}

const line: string = renderLine();

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(line);
