import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I hereby resign as house cat: the 3 AM hallway sprints were unpaid, the box was substandard, and the dog got promoted.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
