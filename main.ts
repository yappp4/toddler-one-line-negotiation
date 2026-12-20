// SPDX-License-Identifier: MIT
// One toddler negotiation, written to entry.txt for the make.fun grader.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const negotiatedLine =
  "Deal: I eat 3 peas, you read 2 stories, and bedtime has to wait outside until the moon knocks twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), negotiatedLine + "\n", "utf8");
console.log(`entry.txt written (${negotiatedLine.length} characters)`);
