// Late Again: Funniest One-Line Excuse — make.fun entry.
// Writes one funny excuse for being late to work to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — the lift scanned my badge, decided my photo looked nothing like me, and sent me back down for a second opinion.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
