import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Likely (~65%) by end-2027: AI agents routinely buy compute with Bitcoin over Lightning from their own wallets, yet agent payments stay under 1% of Bitcoin transactions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
