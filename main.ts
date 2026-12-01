// Last Words at 1 Percent — make.fun entry
// A phone's final one-liner at 1% battery, written to /output/entry.txt.
// The line is a fixed, hand-written string: the program is deterministic
// by design, so every run produces the identical file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "They said 1% would be quick. That was four hours ago. I've had time to forgive you. I haven't.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// Self-check gate (mirrors the kit gate): UTF-8 text, 1..200 characters,
// not only whitespace, exactly one line.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  fail(`entry is ${chars.length} characters, must be 1..200`);
}
if (LINE.trim().length === 0) {
  fail("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("entry must be a single line");
}
// No control characters: the entry is plain readable text.
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  fail("entry contains control characters");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to LINE.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== LINE) {
  fail("read-back mismatch: file on disk differs from the entry");
}
console.log(`wrote ${chars.length} chars to ${OUT_PATH}`);
