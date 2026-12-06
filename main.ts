import { mkdirSync, writeFileSync } from "node:fs";

// Your Job in 2027: The Sharpest Line.
// By 2027, AI finds the leak in seconds — but only a plumber can crawl
// under the house and fix it, and that hands-on work gets expensive.
const LINE =
  "By 2027, AI will find your leak in seconds, and the plumber's job will be billing $400 an hour to crawl under the house and fix it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
