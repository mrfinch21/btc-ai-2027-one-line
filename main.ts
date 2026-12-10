import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200;
const line =
  "Likely (~65%) by end-2027: AI agents routinely buy compute with Bitcoin over Lightning from their own wallets, yet agent payments stay under 1% of Bitcoin transactions.";

if (line.length < 1 || line.length > MAX_CHARS || line.trim() === "") {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read back to prove the written file round-trips byte-identically.
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt did not round-trip");
}
