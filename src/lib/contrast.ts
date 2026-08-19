/**
 * WCAG 2.x contrast. Pure, dependency-free; used by the tokens test and by
 * `_tools/design-check.mjs` (which copies the same maths for the browser).
 */

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.trim().replace(/^#/, "");
  const full = h.length === 3 ? h.split("").map((ch) => ch + ch).join("") : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`bad hex colour: ${hex}`);
  const n = Number.parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Contrast ratio between two opaque colours, 1..21. Order does not matter. */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

/** Composite a foreground with alpha over an opaque background → opaque hex. */
export function flatten(fgHex: string, alpha: number, bgHex: string): string {
  const f = hexToRgb(fgHex);
  const g = hexToRgb(bgHex);
  const mix = f.map((v, i) => Math.round(v * alpha + (g[i] ?? 0) * (1 - alpha)));
  return "#" + mix.map((v) => v.toString(16).padStart(2, "0")).join("");
}

export interface Pair {
  name: string;
  fg: string;
  bg: string;
  min: number;
}

export interface Failure extends Pair {
  ratio: number;
}

/** Returns the pairs that fail their threshold (empty array = all pass). */
export function failingPairs(pairs: readonly Pair[]): Failure[] {
  return pairs
    .map((p) => ({ ...p, ratio: contrastRatio(p.fg, p.bg) }))
    .filter((p) => p.ratio < p.min);
}

/** Convenience for docs: "5.34:1". */
export const fmtRatio = (r: number): string => `${(Math.floor(r * 100) / 100).toFixed(2)}:1`;
