import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your alarm clock's resignation letter, in one line.
// v1: grievance (1,204 snoozes), last day (effective today), handover (the
// toaster takes over) — the humour is the clock taking its job seriously.
const ENTRY =
  "Effective today, I resign: 1,204 snoozes have taught me my ringing is a suggestion, not a summons, so from Monday the toaster — which you actually obey — takes over my shift.";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
