import { describe, expect, it } from "vitest";
import { failingPairs, fmtRatio } from "@/lib/contrast";
import { PAIRS } from "@/styles/tokens";
import { routes } from "@/routes/manifest";

describe("design tokens", () => {
  it("every declared text/background pair meets its WCAG threshold", () => {
    const fails = failingPairs(PAIRS);
    const report = fails.map((f) => `${f.name}: ${f.fg} on ${f.bg} = ${fmtRatio(f.ratio)} (needs ${f.min}:1)`);
    expect(report, report.join("\n")).toEqual([]);
  });
});

describe("route manifest", () => {
  it("has unique paths, titles and descriptions within length limits", () => {
    const paths = routes.map((r) => r.path);
    expect(new Set(paths).size).toBe(paths.length);
    const titles = routes.map((r) => r.title);
    expect(new Set(titles).size, "duplicate titles").toBe(titles.length);
    const descs = routes.map((r) => r.description);
    expect(new Set(descs).size, "duplicate descriptions").toBe(descs.length);
    for (const r of routes) {
      expect(r.path.startsWith("/"), r.path).toBe(true);
      expect(r.title.length, `${r.path} title too long`).toBeLessThanOrEqual(60);
      expect(r.description.length, `${r.path} description too long`).toBeLessThanOrEqual(155);
      expect(r.description.length, `${r.path} description too short`).toBeGreaterThanOrEqual(50);
    }
    expect(paths).toContain("/");
  });
});
