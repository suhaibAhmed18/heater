/**
 * Every text/background pairing the site actually uses, as hex.
 *
 * MUST mirror the @theme block in index.css. `src/test/tokens.test.ts` asserts each pair
 * meets its WCAG threshold (4.5 for body text, 3 for large text ≥ 24px / 18.66px bold and
 * for UI component boundaries). Add a row for every new pairing you introduce.
 *
 * Direction "Homefort" — see docs/design.md §1.
 */

export interface TokenPair {
  name: string;
  fg: string;
  bg: string;
  /** 4.5 = normal text, 3 = large text (≥ 24px) or non-text UI. */
  min: 4.5 | 3;
}

export const colors = {
  bg: "#ffffff",
  surface: "#ffffff",
  surface2: "#f7f2ed",
  surface3: "#f4eee8",
  ink: "#0f2c49",
  ink2: "#3f5772",
  ink3: "#4e6580",
  line: "#e6ded5",
  lineStrong: "#7b8ea3",
  accent: "#c53f0c",
  accentHover: "#a83408",
  accentInk: "#ffffff",
  /** Vivid brand orange. Fills, icon glyphs, rules and display text ≥ 24px ONLY. */
  accentBright: "#ec5311",
  accentSoft: "#fdf0e9",
  /** The only orange allowed on navy — accent measures 2.59:1 there. */
  accentOnDark: "#ff7a45",
  dark: "#0f2c49",
  dark2: "#17395c",
  darkInk: "#ffffff",
  darkInk2: "#b8c8d8",
  darkLine: "#24486b",
  star: "#bd7b0c",
  danger: "#b3123a",
  dangerBg: "#fdeef1",
} as const;

const c = colors;

export const PAIRS: TokenPair[] = [
  // Navy ink on the three light grounds
  { name: "ink on bg", fg: c.ink, bg: c.bg, min: 4.5 },
  { name: "ink on surface-2", fg: c.ink, bg: c.surface2, min: 4.5 },
  { name: "ink on surface-3", fg: c.ink, bg: c.surface3, min: 4.5 },
  { name: "ink-2 on bg", fg: c.ink2, bg: c.bg, min: 4.5 },
  { name: "ink-2 on surface-2", fg: c.ink2, bg: c.surface2, min: 4.5 },
  { name: "ink-2 on surface-3", fg: c.ink2, bg: c.surface3, min: 4.5 },
  { name: "ink-3 on bg", fg: c.ink3, bg: c.bg, min: 4.5 },
  { name: "ink-3 on surface-2", fg: c.ink3, bg: c.surface2, min: 4.5 },
  { name: "ink-3 on surface-3", fg: c.ink3, bg: c.surface3, min: 4.5 },

  // The text-safe orange — anything below 24px
  { name: "accent text on bg", fg: c.accent, bg: c.bg, min: 4.5 },
  { name: "accent text on surface-2", fg: c.accent, bg: c.surface2, min: 4.5 },
  { name: "accent-ink on accent (button)", fg: c.accentInk, bg: c.accent, min: 4.5 },
  { name: "accent-ink on accent-hover", fg: c.accentInk, bg: c.accentHover, min: 4.5 },
  { name: "accent on accent-soft", fg: c.accent, bg: c.accentSoft, min: 4.5 },
  { name: "ink on accent-soft", fg: c.ink, bg: c.accentSoft, min: 4.5 },

  // The vivid orange — large text and non-text only, so the floor is 3
  { name: "accent-bright display text on bg", fg: c.accentBright, bg: c.bg, min: 3 },
  { name: "accent-bright display text on surface-2", fg: c.accentBright, bg: c.surface2, min: 3 },
  { name: "accent-bright display text on surface-3", fg: c.accentBright, bg: c.surface3, min: 3 },
  { name: "accent-bright glyph/fill on bg", fg: c.accentBright, bg: c.bg, min: 3 },
  { name: "accent-ink glyph on accent-bright fill", fg: c.accentInk, bg: c.accentBright, min: 3 },
  { name: "accent-bright on dark (display)", fg: c.accentBright, bg: c.dark, min: 3 },

  // The navy field (bands + footer)
  { name: "dark-ink on dark", fg: c.darkInk, bg: c.dark, min: 4.5 },
  { name: "dark-ink on dark-2", fg: c.darkInk, bg: c.dark2, min: 4.5 },
  { name: "dark-ink-2 on dark", fg: c.darkInk2, bg: c.dark, min: 4.5 },
  { name: "dark-ink-2 on dark-2", fg: c.darkInk2, bg: c.dark2, min: 4.5 },
  { name: "accent-on-dark on dark", fg: c.accentOnDark, bg: c.dark, min: 4.5 },
  { name: "accent-on-dark on dark-2", fg: c.accentOnDark, bg: c.dark2, min: 4.5 },

  // Rating glyphs (decorative; the numeric value is always rendered as text alongside)
  { name: "star on bg", fg: c.star, bg: c.bg, min: 3 },
  { name: "star on surface-2", fg: c.star, bg: c.surface2, min: 3 },
  { name: "star on dark", fg: c.star, bg: c.dark, min: 3 },

  // Validation
  { name: "danger on bg", fg: c.danger, bg: c.bg, min: 4.5 },
  { name: "danger on surface-2", fg: c.danger, bg: c.surface2, min: 4.5 },
  { name: "danger on surface-3", fg: c.danger, bg: c.surface3, min: 4.5 },
  { name: "danger on danger-bg", fg: c.danger, bg: c.dangerBg, min: 4.5 },

  // Non-text UI boundaries (WCAG 1.4.11) and focus rings.
  // line-strong measures 2.92:1 on surface-3 — inputs on that ground use `accent` instead.
  { name: "line-strong on bg (input border)", fg: c.lineStrong, bg: c.bg, min: 3 },
  { name: "line-strong on surface-2 (input border)", fg: c.lineStrong, bg: c.surface2, min: 3 },
  { name: "accent focus ring on bg", fg: c.accent, bg: c.bg, min: 3 },
  { name: "accent focus ring on surface-2", fg: c.accent, bg: c.surface2, min: 3 },
  { name: "accent focus ring on surface-3", fg: c.accent, bg: c.surface3, min: 3 },
  { name: "accent-on-dark focus ring on dark", fg: c.accentOnDark, bg: c.dark, min: 3 },
];
