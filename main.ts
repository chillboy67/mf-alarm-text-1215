// The 5 A.M. Alarm Clock Text-Off — the text an alarm clock sends its
// owner at 5 a.m., ending in a period.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Your bed has filed a restraining order against you, effective immediately.";

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry.trim() !== entry || !entry.endsWith(".")) {
  throw new Error("entry must end with a period and no trailing space");
}
// One clean punch: no second sentence sneaking in before the final period.
if (entry.slice(0, -1).includes(".")) throw new Error("entry must be one sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
