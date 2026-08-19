# Directions — Seven Hills Heating (hvac / heating-boilers)

Three self-contained specimens. Each renders, at 1440 and 390: header + hero with the real headline,
one content section, a card, a form field, the footer strip, then a spec panel with the name, the
concept paragraph, the type pairing and the palette as a live token table with measured WCAG ratios
(the contrast maths is copied from `_kit/src/lib/contrast.ts` into a `<script>` in each file).

Google Fonts `<link>` tags are used **only here**. The winner's families are shipped self-hosted via
`@fontsource-variable/*`.

| # | File | Name | Archetype | Display / body | Accent | One line |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `direction-1.html` | **Plain Answer** | `minimal-airy` | Bricolage Grotesque / DM Sans | copper `#b1461b` | White ground, one copper accent; question 1 of 6 lives *inside* the hero and the price ticket carries the guarantee-years as big as the price. |
| 2 | `direction-2.html` | **Hearth** | `warm-craft` | Fraunces / Work Sans | terracotta `#b5492f` | Cream plaster ground, wonky serif italic; fixed prices set as a café menu with dotted leaders, engineers named with a customer quote from their own suburb. |
| 3 | `direction-3.html` | **Steel & Mustard** | `bold-color-block` | Archivo / Inter | mustard `#f2b705` | Sheffield steel: flat ink/mustard/mint panels butted like radiator sections, the £1,895 set at 144 px as the largest object on the page. |

Screenshots: `direction-{1,2,3}-{1440,390}.png` — rendered with Playwright, looked at before judging.

Scoring and the winner: `../judgement.md`.
