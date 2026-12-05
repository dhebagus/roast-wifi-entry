import { writeFileSync, mkdirSync } from "node:fs";

const ROAST =
  "My Wi-Fi dropped 11 times during one call, then showed full bars — the only thing in my house that lies to my face and still charges me $80 a month.";

// Gate guard: the entry must be exactly one line of 1-180 chars.
// This only validates; the bytes written below are unchanged.
if (ROAST.length < 1 || ROAST.length > 180 || ROAST.includes("\n")) {
  throw new Error(`invalid roast length ${ROAST.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
