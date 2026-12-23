// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My Book Is Propping Up the Phone
const text =
  "My resolution was no scrolling in bed. It's 2:47 a.m., I'm 214 comments deep in 'Why You Should Read Before Bed,' and my book is propping up the phone.";

if (!text.trim() || [...text].length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${[...text].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
