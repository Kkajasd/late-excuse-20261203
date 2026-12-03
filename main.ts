import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — a goose stole my car keys, flew to a wedding in Ohio, and the bride wouldn't give them back until I danced.";

// The gate allows 1–199 characters; fail loudly instead of writing an
// over-long line that would score 0.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1–199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
