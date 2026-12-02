// Usage:
//   npm run solve -- 1              → for each part: run the example, check it,
//                                     then run the real input if the example passed
//   npm run solve -- 1 --example    → example only (or -e)
// The day can also be a folder path such as src/day01 (VS Code tasks use this).
import { existsSync, readFileSync } from "node:fs";

const args = process.argv.slice(2);
const dayArg = args.find((arg) => !arg.startsWith("-")) ?? "";
const dayNumber = Number(dayArg.match(/(\d+)$/)?.[1]);
const exampleOnly = args.includes("--example") || args.includes("-e");

if (!dayNumber) {
  console.error("Usage: npm run solve -- <day> [--example]");
  process.exit(1);
}

const dir = `src/day${String(dayNumber).padStart(2, "0")}`;

// Which example file should this part use?
// Part 1 always uses example.txt. Some puzzles give part 2 a different
// example; if so it lives in example2.txt. Return a path like
// "src/day01/example.txt". existsSync(path) tells you if a file is there.
function exampleFileFor(part: 1 | 2): string {
  if (part == 2 && existsSync(`${dir}/example2.txt`) == true){
      return `${dir}/example2.txt`

  }
  return `${dir}/example.txt`
}

// Runs one part on one file. Returns undefined if the file is empty.
function run(solve: (input: string) => number | string, file: string) {
  const input = readFileSync(file, "utf8");
  if (input.trim() === "") return undefined;

  const start = performance.now();
  const answer = solve(input);
  const ms = (performance.now() - start).toFixed(1);
  return { answer, ms };
}

const { part1, part2 } = await import(`../${dir}/solution.ts`);
const { expected } = await import(`../${dir}/expected.ts`);

for (const [part, solve] of [[1, part1], [2, part2]] as const) {
  console.log(`Part ${part}`);

  // 1. The example, checked against expected.ts
  const exampleFile = exampleFileFor(part);
  const want = expected[`part${part}`];
  const ex = run(solve, exampleFile);
  // true = correct, false = wrong, undefined = couldn't check
  let exampleOk: boolean | undefined;

  if (!ex) {
    console.log(`  example: ${exampleFile} is empty. Paste the example in.`);
  } else if (want === undefined) {
    console.log(`  example: ${ex.answer}  (no expected answer in expected.ts yet)`);
  } else {
    exampleOk = ex.answer === want;
    console.log(
      exampleOk
        ? `  example: ${ex.answer}  ✓ true`
        : `  example: ${ex.answer}  ✗ false: expected ${want}`,
    );
  }

  if (exampleOnly) continue;

  // 2. The real input, unless the example is known to be wrong
  if (exampleOk === false) {
    console.log("  real:    skipped (fix the example first)");
    continue;
  }

  const real = run(solve, `${dir}/input.txt`);
  if (!real) {
    console.log(`  real:    ${dir}/input.txt is empty. Paste your input in.`);
  } else {
    const note = exampleOk ? "" : "  ⚠ example not checked";
    console.log(`  real:    ${real.answer}  (${real.ms} ms)${note}`);
  }
}
