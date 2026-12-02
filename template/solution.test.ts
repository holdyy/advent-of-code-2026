import { describe, expect, it } from "vitest";
import { part1, part2 } from "./solution";

// Paste the example from the puzzle description between the backticks.
const EXAMPLE = `
`;

describe("part 1", () => {
  it("solves the example", () => {
    expect(part1(EXAMPLE)).toBe(0); // replace 0 with the example's answer
  });
});

describe.skip("part 2", () => {
  // remove .skip once you reach part 2
  it("solves the example", () => {
    expect(part2(EXAMPLE)).toBe(0);
  });
});
