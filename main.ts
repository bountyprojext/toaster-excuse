// toaster-excuse: one guilty appliance, one finished sentence.
//
// The whole entry is the single line below. This program's only job is
// to put that line, byte for byte, where the scorer expects to find it.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "For 214 mornings you popped my lever at 40 seconds, scraped the pale side, and called it toast; today I held setting 4 down to black and finished one sentence.";

// Where the line lands, in priority order:
//   1. an explicit path argument, if the caller passed one;
//   2. /output/entry.txt when the judging sandbox provides /output;
//   3. ./entry.txt next to wherever the program is run from.
function pickTarget(argv: string[]): string {
  const explicit = argv[2];
  if (explicit) return explicit;
  if (existsSync("/output")) return join("/output", "entry.txt");
  return join(process.cwd(), "entry.txt");
}

// The gate accepts 1 to 160 characters of UTF-8 on a single line.
// Refuse to write anything that would fail it, so a careless future
// edit to the line above breaks loudly here instead of scoring zero.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry is ${chars} characters; gate allows 1-160`);
  }
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("entry must be one line with no surrounding space");
  }
}

assertGate(EXCUSE);
const target = pickTarget(process.argv);
mkdirSync(dirname(target), { recursive: true });
// No trailing newline: the file is the line itself, nothing after it.
writeFileSync(target, EXCUSE, "utf8");
console.log(`wrote ${[...EXCUSE].length} characters to ${target}`);
