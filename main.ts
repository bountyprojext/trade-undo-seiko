// A single line about a swap that cannot be taken back.
// The bounty gate allows at most 280 characters on one line;
// this program checks the line against that gate before
// handing it to the runner as entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LIMIT = 280;

const confession =
  "In 2017 I traded my grandfather's 1968 Seiko plus $200 for a 'sure thing' ICO allocation; the coin delisted in 2019 at $0.0003, and I now tell time on my phone, which buzzes every anniversary of the swap. He wound that watch every Sunday for 40 years.";

// Reject anything the gate would reject: empty, over the
// limit, split across lines, or padded at either end.
function gateCheck(line: string): void {
  if (line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.length > LIMIT) {
    throw new Error(`entry runs ${line.length} chars, gate allows ${LIMIT}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must stay on one line");
  }
  if (line !== line.trim()) {
    throw new Error("entry carries stray whitespace at an edge");
  }
}

// The runner reads /output/entry.txt; when that directory is
// out of reach (local runs), fall back to ./output/entry.txt.
function dropEntry(line: string): string {
  const payload = line + "\n";
  for (const spot of ["/output/entry.txt", join("output", "entry.txt")]) {
    try {
      mkdirSync(dirname(spot), { recursive: true });
      writeFileSync(spot, payload, "utf8");
      return spot;
    } catch {
      // try the next spot
    }
  }
  throw new Error("could not write entry.txt anywhere");
}

gateCheck(confession);
const landedAt = dropEntry(confession);
console.log(confession);
console.log(`${confession.length} characters -> ${landedAt}`);
