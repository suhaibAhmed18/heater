# Design contract — Seven Hills Heating

Direction **"Homefort"** · archetype `bold-sectional`.

**Reference:** the HomeFort air-conditioning & heating theme
(`https://homefort.like-themes.com/`), supplied by the client as the look they want. This file
records what was taken from it, what was changed, and why. `src/styles/index.css` and
`src/styles/tokens.ts` are a transcription of §1–§4.

**The idea in one line:** navy ground ink, one orange signal, one cream band, square corners —
a page built from full-width plates pressed together, with two blocks straddling the seams so
it reads as one column rather than a stack of boxes.

---

## 1. Tokens

### 1.1 Palette

| Token | Hex | Role · where used |
| --- | --- | --- |
| `--color-bg` | `#ffffff` | Page ground. |
| `--color-surface` | `#ffffff` | Cards. On cream a card is a white fill; on white it is a 1 px `line` rule. |
| `--color-surface-2` | `#f7f2ed` | The cream band. Alternates with white to make rhythm without a second hue. |
| `--color-surface-3` | `#f4eee8` | Inset wells and inputs. **Ink only** — `accent` measures 4.27:1 here and `line-strong` 2.92:1, so neither is allowed on it. |
| `--color-ink` | `#0f2c49` | Navy. Headings, labels, prices — and, as in the reference, body copy too. |
| `--color-ink-2` | `#3f5772` | Paragraphs at lead size. |
| `--color-ink-3` | `#4e6580` | Captions, notes, placeholders, "inc. VAT". |
| `--color-line` | `#e6ded5` | Warm hairline: card rules, price-menu leaders, grid gaps, the blueprint texture. Decorative. |
| `--color-line-strong` | `#7b8ea3` | Input borders, secondary-button borders, unselected chips (WCAG 1.4.11 boundary ≥ 3:1). |
| `--color-accent` | `#c53f0c` | **Text-safe orange.** Buttons, links, eyebrows, small prices — anything under 24px, and any ground carrying white text. |
| `--color-accent-hover` | `#a83408` | Primary button hover/active. |
| `--color-accent-ink` | `#ffffff` | Text and glyphs on the oranges. |
| `--color-accent-bright` | `#ec5311` | **Vivid brand orange.** Icon discs, rules, stat figures, guarantee years, the highlighted phrase in an h2 — fills, glyphs and display text ≥ 24px ONLY. |
| `--color-accent-soft` | `#fdf0e9` | Selected-choice fill, the header phone disc. |
| `--color-accent-on-dark` | `#ff7a45` | The only orange allowed on navy — `accent` measures 2.59:1 there. |
| `--color-dark` | `#0f2c49` | The navy field: the hero scrim, the proof band, the banners, the footer. Same value as `ink` — one colour, two jobs. |
| `--color-dark-2` | `#17395c` | Raised panels inside the navy field. |
| `--color-dark-ink` | `#ffffff` | Text on navy. |
| `--color-dark-ink-2` | `#b8c8d8` | Secondary text on navy. |
| `--color-dark-line` | `#24486b` | Hairlines inside the navy field, and the navy ghost word. |
| `--color-star` | `#bd7b0c` | Rating glyphs. Always accompanied by the numeric value as real text. |
| `--color-danger` | `#b3123a` | Form validation only — crimson, deliberately not orange-adjacent, so an error can never read as brand. |
| `--color-danger-bg` | `#fdeef1` | Error message ground. |

### 1.2 The two oranges — the one change made to the reference

The reference paints everything in a single `#f35d22`. That colour measures **3.28:1** on white
and **3.28:1** under white button text, so on the live theme every button label, every eyebrow
and every price fails WCAG AA. Splitting it fixes that without losing the look:

- `--color-accent` `#c53f0c` — 5.13:1 on white, 4.62:1 on cream, 5.13:1 under white text. Used
  wherever type is involved below 24px.
- `--color-accent-bright` `#ec5311` — 3.61:1 on white, which clears the 3:1 floor for large text
  and non-text graphics. Used for the discs, rules, figures and h2 highlights, i.e. exactly the
  places the vivid orange is most visible.

Every pairing the site uses is listed in `src/styles/tokens.ts` and asserted by
`src/test/tokens.test.ts`. A rendered audit over all eight routes (measuring the computed colour
of every text node against its resolved background) reports zero failures.

**Rule:** `--color-accent-bright` never carries text below 24px. `--color-accent` never appears on
`--color-dark` — use `--color-accent-on-dark` there, and the focus ring switches with it.

---

## 2. Type

**Display — Barlow** (`@fontsource/barlow`, latin 600 + 700). The reference's heading face: a
slightly narrow grotesque with a low-slung `e` and flat terminals that stays dense at 90px and
still reads at 11px in an eyebrow. 700 for h1 and the big figures, 600 for everything else —
Barlow's 600 thins out above about 60px.

**Body — Open Sans Variable** (`@fontsource-variable/open-sans`, `wght` axis; unicode-range means
only the latin subset is downloaded). 16px / 1.78 — the reference's generous body leading is a
large part of why its bands feel calm.

`font-variant-numeric: lining-nums tabular-nums` globally, so every price, kW figure, phone
number, guarantee year and review count aligns in a column.

### 2.1 Fluid scale

| Slot | clamp | @390 | @1440 | Used for |
| --- | --- | ---: | ---: | --- |
| `--text-display` | `clamp(2.75rem, 1.4rem + 5.2vw, 5.625rem)` | 44px | 90px | The Home h1 only |
| `--text-h1` | `clamp(2.5rem, 1.35rem + 4.4vw, 5rem)` | 40px | 80px | Every other route's h1, and the banner headings |
| `--text-price` | `clamp(2.25rem, 1.6rem + 2.6vw, 3.25rem)` | 36px | 52px | Ticket prices, the quote result |
| `--text-h2` | `clamp(2rem, 1.28rem + 2.75vw, 3.375rem)` | 32px | 54px | Section headings |
| `--text-h3` | `clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)` | 20px | 24px | Card titles, questions, form headings |
| `--text-lead` | `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)` | 16px | 18px | Section intros, hero sub |
| `--text-eyebrow` | `0.8125rem` / `0.18em` / uppercase / 600 | 13px | 13px | Every section label |

Hero h1 measures 90px at 1440 and 44px at 390.

### 2.2 The two-tone heading

Every `h2` on the site is navy with one phrase in `accent-bright`. It is the reference's most
repeated device and the reason its sections read as headlines rather than labels. The **h1 is
never two-tone** — the reference's own hero is monochrome white, and splitting a 90px headline
across a line break with a colour change looks like a mistake.

---

## 3. Radius, rules, elevation, texture

**Radius is zero.** Buttons, cards, inputs, tiles, banners — all square. The only curves on the
site are true circles: the icon discs, the logo badge, the avatars, the step numbers
(`--radius-pill`). A softened corner anywhere reads as a different, cheaper site immediately.

| Token | Value |
| --- | --- |
| `--radius-sm` / `-md` / `-lg` | `0px` |
| `--radius-pill` | `999px` — circles and the occasional pill only |

**Shadows** are diffuse, directionless and warm-navy, never offset:

| Token | Value | Where |
| --- | --- | --- |
| `--shadow-card` | `0 0 25px rgb(15 44 73 / .08)` | Resting cards that sit on a photograph edge |
| `--shadow-float` | `0 0 55px rgb(15 44 73 / .13)` | The four blocks that straddle a seam, and the recommended ticket |

Everything else is separated by a 1 px `line` rule, by a `gap-px` grid on a `line` ground, or by
a change of ground.

**Texture:** one drafting grid (`.blueprint`, 88px, `line`, masked out to the bottom right) on the
services band. Two gradients and a mask — no image request, no layout cost. It exists because the
largest cream band would otherwise read as an empty rectangle behind a grid of white cards.

---

## 4. Spacing rhythm

Section padding (block, mobile → desktop): `sm` 40→48 · `md` 64→80 · `lg` 80→112 · `xl` 96→144.

Rhythm rule: never two `surface-2` bands in a row, and the navy bands are always preceded and
followed by white. Home's ground sequence is
`navy(hero) → white → cream → white → cream → navy → white → navy → white → cream → white → cream → white → navy(footer)`.

Grid: `Container` = `min(1240px, 100% − 48px)`; the header and top bar run to 1440px.

---

## 5. Layout devices

1. **The straddled seam.** Four blocks overlap the boundary between two bands: the three lane
   tiles over the bottom of the hero, the stats card over the bottom of the proof band, the
   aggregate card over the reviews banner, and the "since 2011" badge / phone card over the
   corners of a photograph. This is the design's signature, and it is what stops the page reading
   as a stack of rectangles.
2. **The eyebrow.** A short `accent-bright` rule, then the subject in 13px letterspaced caps.
   Opens every band. `src/components/ui/Eyebrow.tsx`.
3. **The ghost word.** The band's subject set at up to 176px in outline only
   (`-webkit-text-stroke`), centred behind the heading. Decorative and `aria-hidden` — the same
   word is always readable in the eyebrow directly below it.
4. **The orange disc.** A lucide glyph, stroked white, in a solid `accent-bright` circle. The
   site's only illustrative element; it appears on service cards, stats, steps and the footer
   contacts, always the same shape, so six in a grid read as one family.
5. **The half-bleed split.** A photograph running off the left edge of the viewport with the
   content on the opposite half — used for the quote starter and, mirrored, for the final CTA.
6. **The price menu.** One line, one number, no asterisk: item name, a faint `line` leader, then
   the price with a superscript £, or the word "included" in orange.
7. **The full-bleed banner.** One photograph under a flat 88% navy wash with centred type. Flat
   rather than a gradient because centred type has to clear 4.5:1 across the whole plate.
8. **The gap-px grid.** Card grids are `grid gap-px bg-line` with white cells, so the rules
   between cards are the grid gap itself and can never double up.

---

## 6. Motion signature

`motion` (framer-motion) via `Reveal`, `useReducedMotion` on every component. Transform and
opacity only — nothing animates layout, colour or size, so CLS stays 0 by construction.

| What | Duration | Easing | Notes |
| --- | ---: | --- | --- |
| Section reveal (`Reveal`) | 600ms | `cubic-bezier(.16,1,.3,1)` | y +18px → 0, opacity 0 → 1, once, 50–70ms stagger between siblings |
| Arrow nudge on hover | 200ms | same | `translateX(4px)` on the trailing arrow of a card link |
| Icon disc on card hover | 300ms | same | `scale(1.05)` |
| Button press | 120ms | linear | `scale(.985)` |
| Accordion marker | 300ms | same | plus rotates 45° into a minus |
| Sticky call bar | 240ms | same | Slides up once past the hero; latched, so it never re-animates on scroll-up |

**What never moves:** the header, the wordmark, prices, the phone number, anything inside a form
once focused, and every photograph — no Ken Burns, no parallax.

**Reduced motion:** `Reveal` renders the final state immediately and the CSS collapses every
transition. Verified: zero running animations and zero faded sections under
`prefers-reduced-motion: reduce`.

---

## 7. Imagery grade

Two grades, never mixed inside one band.

- **Product-in-place** — the appliance on a clean, bright wall with real domestic context. Used
  for the hero, service headers and the price band.
- **Hands and metal** — close, shallow: gloved hands on a pump, a manifold, a gas meter. Used for
  the about split and service-page detail.

Under the navy wash a plate needs mean luminance ≥ 110 to keep any subject at all; anything below
that (`pipework-02` at 35) goes flat black and is barred from a photographic band.

**Hero:** `radiator-05.webp` — a wall-hung combi on a white wall in a bright kitchen. The scrim
holds at 95% across the type column and falls to 5% by the right edge, so the boiler being priced
stays in its own colour instead of going monochrome navy.

**People:** the library has no consistent portrait set, so engineers and reviewers carry designed
initials avatars, never stock faces. Working shots appear as job photography, never as a person.

---

## 8. Wordmark

The mark is a **seven-peak zigzag** in a 30×20 box, 2 px stroke, round joins, held inside a
ring — the seven hills of Sheffield at a glance, a radiator-fin profile up close. The ring is the
same circle that carries every icon on the site, so the logo belongs to the same family as the
service cards and the footer contacts.

Set in Barlow 700 with `SHEFFIELD · GAS SAFE REGISTERED` beneath in 10px / 0.14em caps. The name
never wraps: below `sm` the licence line is dropped and the type steps down, because a three-line
logo in a 64px header reads as a broken build.

`WordmarkLight` for white and cream; `WordmarkDark` for navy, where the mark takes
`accent-on-dark`.

---

## 9. The fixed-price quote flow

Unchanged from the original contract and untouched by the restyle — it is the site's mechanism,
not its skin. Six questions, one screen each, on `/quote`, with question 1 also rendered live in
its own band on Home.

| # | Question | Control | Feeds |
| --- | --- | --- | --- |
| 1 | What kind of home is it? | Radiogroup: terrace · semi · detached · bungalow · flat | Heat-loss band |
| 2 | How many bedrooms? | Radiogroup 1–5+ | Heat-loss band |
| 3 | How many bathrooms or showers? | Radiogroup 1 · 2 · 3+ | Combi vs system, kW |
| 4 | What have you got now? | Radiogroup: combi · system + cylinder · back boiler · electric/none | Conversion work |
| 5 | Is the boiler staying where it is? | Radio yes/no | Relocation work |
| 6 | What's your postcode? | Text, uppercased, outward code accepted | Coverage + install week |

**Build rule:** all pricing is the pure function `quote(answers)` in `src/lib/quote.ts`, covered by
38 Vitest cases. No component does pricing arithmetic. State is URL-driven
(`?step=&home=&beds=…`) so a step is linkable, the back button walks the flow, and there is no
store.

**a11y:** each step is a `<fieldset>` with a `<legend>` carrying the question; the step heading
receives focus on change; progress is an `<ol>` with `aria-current="step"` and a visible
"Question 3 of 6"; chips are real radios whose checked state is a fill **and** a tick, never
colour alone.

---

## 10. Component inventory

Primitives (`Section`, `Container`, `Button`, `Field`, `Accordion`, `Tabs`, `Dialog`, `Reveal`)
plus the four this direction adds: `Eyebrow`, `GhostWord`, `IconCircle`, `Stars`.

**Global** — `TopBar` (navy: email, address, phone, hours, one orange CTA block flush right;
desktop only) · `Header` (white, 80px, sticky; the top bar scrolls away) · `Footer` (navy: centred
mark, four orange contact discs, four link columns, credentials, bottom bar) · `StickyCallBar`
(≤ 767, latched past the hero: navy phone block + orange fixed-price block, edge to edge).

**`/` Home** — `Hero` · `LaneTiles` (straddling) · `AboutSplit` · `ServiceGrid` · `PriceMenu` ·
`QuoteStarter` · `ProofBand` (+ straddling stats) · `HowItWorks` (+ callback form) · `CtaBanner` ·
`PriceTickets` · `Testimonials` · `FaqBand` · `AreasBand` · `FinalCta`.

**`/quote`** — six steps → result (three tickets + surcharge lines) → booking form → payload.
No header CTA on this route.

**`/services`** — `PageHero` · `ServiceGrid` (full) · `PriceMenu` (all groups) · `CtaBanner` ·
`FinalCta`.

**`/services/:slug`** (4) — `PageHero` · price + what's included · three steps · `FaqBand` ·
reviews for that job · related · `FinalCta`. `Service` + `BreadcrumbList` + `FAQPage` JSON-LD.

**`/reviews`** — `PageHero` · straddling aggregate card · filter toggles + grid · `FinalCta`.

**`/about`** — `PageHero` · story split · four engineers · four credentials · `FinalCta`.

**`/service-areas`** — `PageHero` · ten districts · offline postcode check · `FinalCta`.

**`*` 404** — the seven peaks flattened to a line, "No heat here either.", three ways out.

---

## 11. Why this cannot be pasted onto another trade

The hero is question 1 of 6 of a boiler quote; the ticket welds a manufacturer guarantee length to
a fitted price inc. VAT; the price menu itemises flue, filter, flush and old-boiler disposal; the
mark is seven peaks that are also radiator fins. Move any of it to a plumber, a roofer or an
electrician and the device stops meaning anything — those trades do not sell a fixed-price product
whose warranty length buyers compare before they call.
