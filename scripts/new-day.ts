// Usage: npm run new -- 1   → creates src/day01/ from the template
import { cpSync, existsSync, writeFileSync } from "node:fs";

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run new -- <day number>");
  process.exit(1);
}

const dir = `src/day${String(day).padStart(2, "0")}`;
if (existsSync(dir)) {
  console.error(`${dir} already exists`);
  process.exit(1);
}

cpSync("template", dir, { recursive: true });
// Empty files to paste into (both are gitignored)
writeFileSync(`${dir}/testData.txt`, "");
writeFileSync(`${dir}/realData.txt`, "");

console.log(`Created ${dir}. Next:
  1. Paste the puzzle's example into   ${dir}/testData.txt
  2. Put the example's answer into     ${dir}/expected.ts
  3. Paste your real input into        ${dir}/realData.txt`);
