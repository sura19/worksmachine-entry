// Works on My Machine: The Funniest One-Line AI Excuse
// Writes the single excuse line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first run: tightened the setup and landed the punchline
// on the named detail at the end instead of explaining the apostrophe.
const line =
  "I kept the README to 'works on my machine' because testing meant one user named Test, card 4242, and a strict no-O'Briens policy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
