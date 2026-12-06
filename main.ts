// run288 — One Line, 2027: "The Central Bank Hedge"
// Writes the chosen one-line entry (V1) to /output/entry.txt.
// Gate: UTF-8, 1–200 characters. No network, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Bitcoin crosses $200,000 in 2027 when a G7 treasury discloses a 100,000-coin reserve, turning a rebellion built to abolish central banks into their hedge against themselves.";

// Gate check: the entry must be 1–200 characters of UTF-8 text.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} outside gate 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
