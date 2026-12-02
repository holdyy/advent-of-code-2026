import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { expected } from "./expected";
import { part1, part2 } from "./solution";

// Reads a file that sits next to this test (e.g. example.txt).
const read = (name: string) =>
  readFileSync(new URL(`./${name}`, import.meta.url), "utf8");

// Paste the puzzle's example into example.txt.
// If part 2 uses a different example, put it in example2.txt.
const example = read("example.txt");
const example2 = existsSync(new URL("./example2.txt", import.meta.url))
  ? read("example2.txt")
  : example;

// Each test is skipped until you fill in its answer in expected.ts.
describe("example", () => {
  it.skipIf(expected.part1 === undefined)("part 1", () => {
    expect(part1(example)).toBe(expected.part1);
  });

  it.skipIf(expected.part2 === undefined)("part 2", () => {
    expect(part2(example2)).toBe(expected.part2);
  });
});
