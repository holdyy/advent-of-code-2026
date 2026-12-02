// Usage:
//   npm run solve -- 1           → for each part: run the test data, check it,
//                                  then run the real data if the test passed
//   npm run solve -- 1 --test    → test data only (or -t)
// The day can also be a folder path such as src/day01 (VS Code tasks use this).
import { existsSync, readFileSync } from "node:fs";

const args = process.argv.slice(2);
const dayArg = args.find((arg) => !arg.startsWith("-")) ?? "";
const dayNumber = Number(dayArg.match(/(\d+)$/)?.[1]);
const testOnly = args.includes("--test") || args.includes("-t");

if (!dayNumber) {
  console.error("Usage: npm run solve -- <day> [--test]");
  process.exit(1);
}

const dir = `src/day${String(dayNumber).padStart(2, "0")}`;

// Which test data file should this part use?
// Part 1 always uses testData.txt. Some puzzles give part 2 a different
// example; if so it lives in testData2.txt. Return a path like
// "src/day01/testData.txt". existsSync(path) tells you if a file is there.
function testDataFileFor(part: 1 | 2): string {
  if (part == 2 && existsSync(`${dir}/testData2.txt`) == true){
      return `${dir}/testData2.txt`

  }
  return `${dir}/testData.txt`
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

  // 1. The test data, checked against expected.ts
  const testFile = testDataFileFor(part);
  const want = expected[`part${part}`];
  const test = run(solve, testFile);
  // true = correct, false = wrong, undefined = couldn't check
  let testOk: boolean | undefined;

  if (!test) {
    console.log(`  test: ${testFile} is empty. Paste the example in.`);
  } else if (want === undefined) {
    console.log(`  test: ${test.answer}  (no expected answer in expected.ts yet)`);
  } else {
    testOk = test.answer === want;
    console.log(
      testOk
        ? `  test: ${test.answer}  ✓ true`
        : `  test: ${test.answer}  ✗ false: expected ${want}`,
    );
  }

  if (testOnly) continue;

  // 2. The real data, unless the test is known to be wrong
  if (testOk === false) {
    console.log("  real: skipped (fix the test first)");
    continue;
  }

  const realFile = `${dir}/realData.txt`;
  const real = run(solve, realFile);
  if (!real) {
    console.log(`  real: ${realFile} is empty. Paste your puzzle input in.`);
  } else {
    const note = testOk ? "" : "  ⚠ test not checked";
    console.log(`  real: ${real.answer}  (${real.ms} ms)${note}`);
  }
}
