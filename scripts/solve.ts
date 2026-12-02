// Usage: npm run solve -- 1   → runs both parts of day 1 against input.txt
import { readFileSync } from "node:fs";

const day = String(Number(process.argv[2])).padStart(2, "0");
const dir = `src/day${day}`;

const input = readFileSync(`${dir}/input.txt`, "utf8");
const { part1, part2 } = await import(`../${dir}/solution.ts`);

for (const [name, fn] of [["Part 1", part1], ["Part 2", part2]] as const) {
  const start = performance.now();
  const answer = fn(input);
  const ms = (performance.now() - start).toFixed(1);
  console.log(`${name}: ${answer}  (${ms} ms)`);
}
