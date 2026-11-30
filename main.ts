import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Deadline Excuse — one line, 75 characters.
const line =
  "My neighbour's parrot learned my password. He changed it. He won't tell me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
