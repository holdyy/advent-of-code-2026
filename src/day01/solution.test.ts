import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { expected } from "./expected";
import { part1, part2 } from "./solution";

// Reads a file that sits next to this test (e.g. testData.txt).
const read = (name: string) =>
  readFileSync(new URL(`./${name}`, import.meta.url), "utf8");

// Paste the puzzle's example into testData.txt.
// If part 2 uses a different example, put it in testData2.txt.
const testData = read("testData.txt");
const testData2 = existsSync(new URL("./testData2.txt", import.meta.url))
  ? read("testData2.txt")
  : testData;

// Each test is skipped until you fill in its answer in expected.ts.
describe("test data", () => {
  it.skipIf(expected.part1 === undefined)("part 1", () => {
    expect(part1(testData)).toBe(expected.part1);
  });

  it.skipIf(expected.part2 === undefined)("part 2", () => {
    expect(part2(testData2)).toBe(expected.part2);
  });
});
