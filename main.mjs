// SPDX-License-Identifier: MIT
// Toddler's One-Line Negotiation — writes one negotiated line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Deal: I eat 3 peas, you read 2 stories, and bedtime has to wait outside until the moon knocks twice.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} characters to entry.txt`);
