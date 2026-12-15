// One confession for "The Trade You Wish You Could Undo".
// Shape of the line: a 2017 swap (heirloom watch plus cash for an ICO
// allocation), the 2019 delisting price, and the lasting cost — time now
// told by a phone that buzzes on every anniversary, set against a
// grandfather who wound that watch every Sunday for forty years.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const confession: string =
  "In 2017 I traded my grandfather's 1968 Seiko plus $200 for a 'sure thing' ICO allocation; the coin delisted in 2019 at $0.0003, and I now tell time on my phone, which buzzes every anniversary of the swap. He wound that watch every Sunday for 40 years.";

const GATE_MAX = 280;

function checkLine(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > GATE_MAX) {
    throw new Error(`entry must be 1-${GATE_MAX} characters, got ${count}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  return count;
}

const characters = checkLine(confession);

let writtenTo = "/output/entry.txt";
try {
  mkdirSync(dirname(writtenTo), { recursive: true });
  writeFileSync(writtenTo, confession + "\n", "utf8");
} catch {
  writtenTo = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(writtenTo), { recursive: true });
  writeFileSync(writtenTo, confession + "\n", "utf8");
}

console.log(confession);
console.log(`characters: ${characters}`);
console.log(`written: ${writtenTo}`);
