import { mkdirSync, writeFileSync } from "node:fs";

// Your Job in 2027: The Sharpest Line.
// By 2027, AI finds the leak in seconds — but only a plumber can crawl
// under the house and fix it, and that hands-on work gets expensive.
const LINE =
  "By 2027, AI will find your leak in seconds, and the plumber's job will be billing $400 an hour to crawl under the house and fix it.";

// Guard: the gate requires 1 to 140 UTF-8 characters, non-blank.
if (LINE.trim().length === 0 || [...LINE].length > 140) {
  throw new Error("entry must be 1 to 140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
