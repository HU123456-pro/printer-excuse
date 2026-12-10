// The Printer Excuse Open — make.fun entry.
// Writes this entry's single excuse line to /output/entry.txt.
//
// The excuse: the printer is not broken — it feeds on panic, and a deadline
// panic seasoned with three espressos is a delicacy. Personifying the
// printer as a picky gourmet makes the excuse unfalsifiable, which is the
// whole point of a printer excuse that actually works.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The printer only fails during deadlines because it feeds on panic — and yours, seasoned with three espressos, is a delicacy.";

// The sealed scorer accepts only UTF-8 text of 1 to 160 characters, exactly
// one line, and not only white space — so fail loudly here rather than write
// an entry the gate would mark invalid.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} characters, outside 1-160`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
