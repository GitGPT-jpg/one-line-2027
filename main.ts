// SPDX-License-Identifier: MIT
// One Line, 2027
// Writes one bold sentence predicting something about Bitcoin in 2027
// to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "In 2027 Bitcoin trades above $150,000 — not because Wall Street finally arrives, but because the people who bought the December 2026 crash refuse to sell it back to them.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

// Gate: a single sentence, 1-200 characters, predicting something for 2027.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`2027 line must be one line of 1-200 chars, got ${LINE.length}`);
}
if (!LINE.includes("2027") || (LINE.match(/\./g) || []).length !== 1) {
  throw new Error("entry must be a single sentence about 2027");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), LINE + "\n", "utf8");
