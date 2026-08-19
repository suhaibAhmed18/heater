# docs/ — the design process for this site

Files are produced in this order; each one is an input to the next.

| # | File | What it is | Done when |
| --- | --- | --- | --- |
| 1 | `research.md` | 5–8 reference sites for THIS sub-niche (URL · what to steal · what to avoid), competitor CTA + trust-signal inventory, niche must-haves, chosen brand/locale/city with the collision search noted | someone could brief a designer from it |
| 2 | `directions/direction-1.html`, `-2`, `-3` (+ `directions/README.md`) | three genuinely different self-contained specimens: hero, one section, a card, a form field, footer strip, at 1440 and 390; real fonts (Google Fonts `<link>` allowed **only here**), candidate palette with contrast ratios; a name, a concept paragraph tied to the trade, type pairing | each could be built as-is |
| 3 | `judgement.md` | the three scored 1–5 on distinctiveness, conversion clarity, trust, photography fit, motion opportunity, a11y risk, build risk; winner; grafts from the losers; ledger line appended to `_research/direction-ledger.md` | the choice is defensible in two sentences |
| 4 | `design.md` | the contract: tokens (hex · role · contrast), fluid type scale, radius ladder, spacing rhythm, layout devices, motion signature, imagery grade, component inventory | `src/styles/index.css` and `src/styles/tokens.ts` are a transcription of it |
| 5 | `content-to-supply.md` | every fictional value a real client replaces (names, phone, address, licence numbers, prices, reviews, photos, team) | nothing on the site is missing from the list |

Rules that do not bend:

- Direction archetype may be used at most twice across the twenty sites and never twice in one family — read the ledger before step 2.
- No lorem ipsum, no "Lorem Trade Co", no fake awards from real bodies. Fictional credentials use fictional-safe wording ("State licence #…" pattern is fine; do not print a real registry number).
- Every photograph is looked at before it is used.
