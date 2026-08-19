# Research — hvac / heating-boilers (UK Gas Safe heating engineer, boiler install & service)

Inputs: `_research/hvac-family.md` §5 (Heating & Boilers brief, inspiration index, conversion patterns, type
pairings, anti-patterns) plus five fresh fetches on 2026-08-18: heatable.co.uk (home), iheat.co.uk (home),
warmzilla.co.uk (home), sheffieldboilerpeople.co.uk (the real local independent in the chosen city), and BOXT via
search roundups (boxt.co.uk returned 403 to a direct fetch; energyguide.org.uk + realhomes.com reviews used instead).

## Reference table

| Site | What to steal | What to avoid |
| --- | --- | --- |
| [heatable.co.uk](https://www.heatable.co.uk/) — the archetype for this lane | Hero = "Upgrade your home with ease" + product tiles with **from-prices** (New boilers from £1,825 …); the three-step "You answer → You pick → We fit"; trust block stacked once (Which? Trusted Trader 3 yrs · 10,000+ 5-star reviews · Gas Safe/MCS/FCA); Price Promise ("Got a cheaper price? We'll match it"); 12-month workmanship warranty stated plainly; founder story (brothers Ben & Sam) as the human note | Six product tiles dilute a local engineer — we sell three things well (boilers, heat, service); coral-pink accent is theirs; national-platform tone ("local installers") is exactly what a Sheffield engineer can beat with named people |
| [boxt.co.uk/boilers](https://www.boxt.co.uk/boilers) — largest online installer | "Answer a few questions, see fixed prices, no home visit"; **next-working-day install** as the headline promise; 4.8/5 from 56,000+ Trustpilot reviews as one number; "what's included in the fixed price" bundling clarity | Orange-everything; enormous scale claims a local firm cannot make; a quote flow that pushes hard to checkout before trust is built |
| [iheat.co.uk](https://www.iheat.co.uk/) | "Boiler installations, made easy." + "fixed quote in seconds, no hidden costs, 0% APR"; product tiles show **price + £/month + warranty years** together (Navien NCB 300 £1,775–£1,975; Worcester Greenstar 4000 £2,449); "Start quote →" as the single CTA | "Over 10,000 5-star reviews" repeated five times; six tiles again; brand logos as the main visual |
| [warmzilla.co.uk](https://www.warmzilla.co.uk/) | "Click → Pick → We fit" three-step; Best Price Guarantee; Home Cover (service plan) as a product card next to installs — a recurring-revenue idea for the local firm | Dinosaur mascot (Derek) — playful reads cheap for a £2.5k purchase; no prices on the homepage; badge soup in the footer (Gas Safe, Checkatrade, CTM, MSM, FCA, ICO, REFCOM) |
| [sheffieldboilerpeople.co.uk](https://sheffieldboilerpeople.co.uk/) — the real local competitor | Fixed prices on the homepage for **three named ranges** (Easy Heat from £2,000 · Cosy Home from £2,370 · Cosy Home Plus from £2,560, Ideal/Vaillant/Worcester); reviews with real suburbs (Dronfield, Millhouses, Bradfield); "keeping the 7 hills cosy since 2013"; local dialect as warmth | "Welcome to …" headline; three CTAs of equal weight; dialect ("Eyup!", "tha' knows") tips into gimmick; WordPress rhythm |
| [glowgreenltd.com](https://www.glowgreenltd.com/) (family research) | Long-form advice hub ("best boiler installers UK") as SEO + trust; clear guarantee wording | Content-farm density; nothing distinctive visually |
| [anuchome.com](https://anuchome.com) — Awwwards SOTD home services (family index) | Editorial restraint: numbered service framing, one accent, acres of white space — proof that a home-services firm can look like a studio | Not price-led; a boiler buyer needs a number above the fold |
| [siteinspire home & garden](https://www.siteinspire.com/websites/category/home-and-garden) (family index) | Single accent + one display face + negative space reads expensive; product-photography restraint (object on plain ground) | Pure typographic sites hide the proof (reviews, engineers) this buyer needs |

## Trust-signal inventory (ranked by frequency across the set)

1. **Gas Safe registered** — universal, legally required; the premium sites show it once, large, near the CTA, not in a badge strip.
2. **Review score + count** as one number (4.8 · 56,000 / 10,000+ 5-star / 4.89 from 358) — every site; local firms win with suburb-named quotes.
3. **Fixed price, no home visit, no hidden costs** — the platform sites' entire pitch; the local firm can add "priced by a Sheffield engineer, not an algorithm".
4. **Warranty/guarantee years** — manufacturer warranty (5–12 yrs) + workmanship guarantee (12 months) stated on the price tile.
5. **Which? Trusted Trader / Trustpilot / Checkatrade** — third-party endorsement (fictional-safe wording for us: "vetted-trader scheme member", no real body claimed).
6. **Price match / Price Promise** — Heatable, WarmZilla, BOXT.
7. **Next-day / fast install slot** — BOXT's headline; iHeat "as soon as next day".
8. **0% APR finance / £/month** — every platform; local firms rarely show it (opportunity).
9. **Manufacturer-accredited installer** (Worcester Bosch, Vaillant, Ideal) — Sheffield Boiler People, Brookhouse Gas.
10. **Founder/engineer faces** — Heatable's brothers; local firms show the van, rarely the people (opportunity: named engineers).

## CTA inventory

Header: phone (0114 …) + "Get a fixed price" / "Start quote →". Hero: one primary — "Get my fixed price" (Heatable), "Start quote →" (iHeat), "See boiler prices"; secondary "Book a boiler service" or "Talk to an engineer". Body: "Pick this boiler", "Book a service", "Get a repair slot", "Join Home Cover", "Check finance". Mobile: sticky "Get a fixed price" (Heatable) or sticky phone. Conversion research: 2–3 CTAs above the fold max; UK big-ticket sites convert by replacing the lead form with the fixed-price flow + one stacked trust block.

## Niche must-haves (decided for this site)

| Must-have | Decision |
| --- | --- |
| **Fixed-price boiler quote flow** | **Yes — the hero and the niche must-have.** Six questions (property type · bedrooms · bathrooms/showers · current system · boiler moving? · postcode) → recommended type + kW band + three price tiers (Essential / Recommended / Best) with £/month illustration. Pure function `src/lib/quote.ts` with vitest first (Phase B) |
| Sticky mobile call bar | Yes — `emergency24h: true` (24-hour breakdown line, no-heat/no-hot-water priority); bar shows "Call" + "Fixed price" |
| Boiler service booking | Yes — fixed-price service tile (£85) with a simulated slot picker; annual service reminder as a plan |
| Repair | Yes — fixed diagnostic + hourly labour stated; "no fix, no labour charge" style promise |
| Service plan | Yes — one named plan ("Seven Hills Care", annual service + priority breakdown + 10% off parts) |
| Finance | Yes — "0% APR over 24 months on selected packages, subject to status" wording; £/month on tiles; no lender named |
| Price promise | Yes — like-for-like written quote matched |
| Heat-pump-ready | Yes — one section + one service page: "heat-pump-ready today: we size radiators and pipework for a future heat pump" (no grant amounts claimed) |
| Smart controls | Yes — a service page and an add-on line in the quote |
| Central heating (radiators, power-flush, cylinders) | Yes — service pages |
| Landlord gas safety certificates | Yes — a fixed-price tile (£65) — high-frequency local search |
| Reviews | Aggregate + suburb-named quotes on every service page |
| Service-area pages | Index + 12 towns around Sheffield |
| Shop | No — tiles are packages, not a cart |

## Locale decision

UK → **Sheffield, South Yorkshire**, base in **Abbeydale (S7)**. Sheffield has the UK's classic boiler-market housing
stock (Victorian terraces, 1930s semis, post-war estates), a hilly cold micro-climate, and a mature fixed-price local
competitor (Sheffield Boiler People) that proves the buyer already expects prices online. Spelling en-GB, GBP, °C,
kW, phone `0114 496 xxxx` (Ofcom's reserved drama range for Sheffield — cannot collide with a live number).

## Brand, city, collision search

**Seven Hills Heating** (legal: Seven Hills Heating Ltd), Sheffield. Sheffield is "built on seven hills"; the name is
local, calm and product-neutral (no flame, no drop). Collision searches run 2026-08-18:

- `"Seven Hills Heating" OR "Seven Hills Gas" OR "Seven Hills Boilers" Sheffield` → no company of that name; results
  were Sheffield Boiler People ("keeping the 7 hills really cosy since 2013" — a slogan, not a name), Aqua Gas,
  1st Call Gas, Brookhouse Gas.
- Rejected earlier: **Rivelin Heating** (Rivelin Plumbing & Heating exists, 2 Rivelin Park Drive, S6 — real one-man
  firm), **Loxley Heating** (CPH Boiler Repairs trades heavily as "Loxley" and the suburb name would read as theirs).

## Positioning (three sentences)

Seven Hills Heating gives Sheffield homeowners the platform experience — a real fixed price online in two minutes,
next-available install date, everything included — from a Gas Safe engineer they can name and who has stood in a
Crookes terrace before. We fit boilers priced for the house you actually have, sized for a heat pump you might have
later, and we service what we fit for as long as you own it. Calm, plain-spoken and exact: the price on the screen
is the price on the invoice.
