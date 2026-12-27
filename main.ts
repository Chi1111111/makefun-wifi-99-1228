import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The router's excuse at the exact moment the download hits 99% and drops:
// smug, bureaucratic, and still holding a grudge about March.
const line =
  "Per section 99 of the router handbook, the final percent is withheld pending a written apology for unplugging me in March.";

if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length > 180) throw new Error("entry exceeds 180 characters: " + line.length);

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log("(" + line.length + " characters)");
