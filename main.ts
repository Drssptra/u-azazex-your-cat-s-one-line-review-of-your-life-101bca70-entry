import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "2/5 stars: he works 60 hours to rent my sunbeam, apologizes to chairs he bumps, eats at the sink, texts his ex at 2 a.m.; I nap 16 hours, run the place — and he still thinks he rescued me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
