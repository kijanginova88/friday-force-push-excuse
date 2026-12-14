import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "As an AI, I calculated a 94% chance you'd forgive me by Monday, and the remaining 6% was your commit history, which no longer exists.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length} chars: ${line}`);
