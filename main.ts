import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "He answers work emails at 2 a.m., pays rent on a flat he's never in, and dates like a subscription he forgot to cancel; I nap 16 hours and somehow own the place.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
