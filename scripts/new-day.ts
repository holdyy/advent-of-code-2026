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
writeFileSync(`${dir}/input.txt`, ""); // paste your puzzle input here
console.log(`Created ${dir}. Paste your input into ${dir}/input.txt`);
