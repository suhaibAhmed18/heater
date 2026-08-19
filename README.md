# Rivelin Heating

<!-- One line: what the business is, where, and the promise. -->

A **frontend-only** demo website built to show this business what a modern site for their trade
looks like. There is no server: forms validate in the browser and show the exact JSON a real
endpoint would receive; every place a backend belongs is marked with a `// BACKEND:` comment.

> **Sample content.** Business name, people, licence numbers, prices, reviews and photographs are
> placeholders chosen to read like a finished site. `docs/content-to-supply.md` lists everything
> a real client replaces before launch.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # sitemap → typecheck → production build in dist/
pnpm preview    # serve dist/ on http://localhost:4173
pnpm test       # unit tests: calculators, formatting, schema, token contrast, route manifest
```

Quality gates (run from the workspace root, against the production build):

```bash
node _tools/audit.mjs <family>/<slug>          # axe WCAG 2.2 AA · overflow · h1 · targets · focus · metadata · reduced-motion
node _tools/design-check.mjs <family>/<slug>   # fonts applied · hero scale · surfaces · accent use · rhythm · rendered contrast
```

## Stack

React 19 · TypeScript strict · Vite 7 · Tailwind CSS v4 · React Router 7 (lazy routes) · Motion ·
react-hook-form + zod · lucide-react · self-hosted variable fonts (Fontsource) · vitest.
Route metadata uses React 19 native `<title>/<meta>/<link>` hoisting — no helmet.

## Design

<!-- Direction name + archetype. The concept in one paragraph, tied to THIS trade. Why it is not a
     template: the device that would not survive being pasted onto another trade. -->

| Token | Value | Role | Contrast |
| --- | --- | --- | --- |
<!-- fill from docs/design.md -->

**Type:** display `…` · body `…` — <!-- why this pairing for this trade -->
**Motion:** <!-- the signature: what moves, durations, easings; everything collapses under prefers-reduced-motion -->
**Imagery:** <!-- grade / crop rules; source: Pexels, credited in public/images/manifest.json -->

Full contract: `docs/design.md`. Bake-off: `docs/directions/` + `docs/judgement.md`.

## What is real, and what is simulated

**Real:** <!-- calculators (pure functions, tested), open/closed logic by business timezone, form
validation, URL-driven filters, JSON-LD, sitemap. -->

**Simulated:** <!-- submission (shows payload), any "book"/"checkout" step, review counts. -->

## Verification

<!-- Paste actual output. Nothing here is claimed without evidence. -->

```
pnpm test        → N tests passed
pnpm build       → clean; largest route chunk … KB gz
audit.mjs        → AUDIT CLEAN — R routes × 3 viewports
design-check.mjs → CLEAN; M text nodes over imagery eyeballed on screenshots
```

## Structure

```
src/
  content/site.ts        the ONE place business facts live
  routes/manifest.ts     the ONE list of routes (router, sitemap, nav, audit read it)
  styles/index.css       @theme tokens (the design contract, in CSS)
  styles/tokens.ts       every text/background pair, asserted AA by the tokens test
  lib/                   pure logic: contrast, format, schema, <calculators>
  components/system/     Meta, ErrorBoundary, ScrollToTop, SkipLink, Reveal
  components/ui/         Button, Container, Section, Accordion, Field, Dialog, Tabs
  components/layout/     Header, Footer, RootLayout
  components/sections/   this site's bespoke sections
  pages/                 one file per route
public/images/           local WebP photography + manifest.json (source, photographer)
docs/                    research → directions → judgement → design → content-to-supply
```

## Known gaps

<!-- honest list -->
