import { describe, expect, it } from "vitest";
import { contrastRatio, failingPairs, flatten, fmtRatio, hexToRgb } from "./contrast";

describe("contrast", () => {
  it("parses 3- and 6-digit hex", () => {
    expect(hexToRgb("#fff")).toEqual([255, 255, 255]);
    expect(hexToRgb("1d4ed8")).toEqual([29, 78, 216]);
    expect(() => hexToRgb("#12")).toThrow(/bad hex/);
  });

  it("black on white is 21:1 and symmetric", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrastRatio("#ffffff", "#000000")).toBeCloseTo(21, 5);
  });

  it("matches the canonical WCAG boundary example", () => {
    // #767676 on white is the well-known "just passes AA" grey.
    expect(contrastRatio("#767676", "#ffffff")).toBeCloseTo(4.54, 2);
  });

  it("flattens alpha over a background", () => {
    expect(flatten("#000000", 0.5, "#ffffff")).toBe("#808080");
    expect(flatten("#ff0000", 1, "#ffffff")).toBe("#ff0000");
  });

  it("reports only failing pairs", () => {
    const fails = failingPairs([
      { name: "ok", fg: "#000", bg: "#fff", min: 4.5 },
      { name: "bad", fg: "#999", bg: "#fff", min: 4.5 },
    ]);
    expect(fails.map((f) => f.name)).toEqual(["bad"]);
    expect(fails[0]?.ratio).toBeLessThan(4.5);
  });

  it("formats ratios floored to 2 dp", () => {
    expect(fmtRatio(4.549)).toBe("4.54:1");
  });
});
