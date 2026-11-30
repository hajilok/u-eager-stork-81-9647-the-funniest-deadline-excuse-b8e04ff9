import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Deadline Excuse — one line, 117 characters.
const line =
  "The file was done. Then my toddler renamed it 'poop', emailed it to my boss, and deleted the original out of respect.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
