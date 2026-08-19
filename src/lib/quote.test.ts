/**
 * Written BEFORE src/lib/quote.ts (docs/design.md §9 build rule).
 *
 * The whole site rests on this function: the hero starts it, /quote finishes it, and the three
 * price tickets on Home are its output for an illustrative 3-bed semi. If it is wrong, the site
 * lies about money — so every branch is asserted here and no component does price arithmetic.
 */
import { describe, expect, it } from "vitest";
import {
  BOILERS,
  HOME_TYPES,
  isCovered,
  parsePostcode,
  quote,
  SAMPLE_ANSWERS,
  type QuoteAnswers,
  type QuoteOk,
  readAnswers,
  writeAnswers,
  isComplete,
  firstUnanswered,
  TOTAL_STEPS,
  FROM_PENCE,
  SAMPLE_QUOTE,
} from "./quote";

const answers = (over: Partial<QuoteAnswers> = {}): QuoteAnswers => ({
  home: "semi",
  beds: 3,
  baths: 1,
  current: "combi",
  staying: true,
  postcode: "S7 1FR",
  ...over,
});

/** Narrows to the priced result, failing loudly instead of returning a wrong-shaped object. */
const ok = (a: QuoteAnswers): QuoteOk => {
  const r = quote(a);
  if (r.coverage !== "inside") throw new Error(`expected a priced quote, got coverage="${r.coverage}"`);
  return r;
};

describe("parsePostcode", () => {
  it("accepts a full UK postcode in any case or spacing", () => {
    for (const raw of ["S7 1FR", "s71fr", "  S7   1fr  ", "S7-1FR"]) {
      expect(parsePostcode(raw), raw).toEqual({ ok: true, postcode: "S7 1FR", district: "S7" });
    }
  });

  it("accepts an outward code on its own, because a coverage check only needs the district", () => {
    expect(parsePostcode("S17")).toEqual({ ok: true, postcode: "S17", district: "S17" });
    expect(parsePostcode("de45")).toEqual({ ok: true, postcode: "DE45", district: "DE45" });
  });

  it("rejects malformed input without throwing", () => {
    for (const raw of ["", "   ", "12345", "SHEFFIELD", "S", "S7 1F", "S7 1FRX", "!!"]) {
      const r = parsePostcode(raw);
      expect(r.ok, `expected "${raw}" to be rejected`).toBe(false);
      if (!r.ok) expect(r.reason.length).toBeGreaterThan(0);
    }
  });
});

describe("coverage", () => {
  it("covers the districts named in site.serviceAreas", () => {
    for (const d of ["S1", "S7", "S11", "S17", "S18", "S21", "S26", "S36", "S41", "S60", "S71", "S81", "DE45", "DN4"]) {
      expect(isCovered(d), d).toBe(true);
    }
  });

  it("does not covertly cover the rest of the country", () => {
    for (const d of ["M1", "LS6", "EH1", "SW1", "B1", "NG1", "S99", "DE1", "DN99"]) {
      expect(isCovered(d), d).toBe(false);
    }
  });

  it("returns an outside-area result instead of a price when the postcode is out of area", () => {
    const r = quote(answers({ postcode: "M1 1AE" }));
    expect(r.coverage).toBe("outside");
    if (r.coverage === "outside") expect(r.district).toBe("M1");
  });

  it("returns an invalid result — not a crash — when the postcode is malformed", () => {
    const r = quote(answers({ postcode: "not a postcode" }));
    expect(r.coverage).toBe("invalid");
  });
});

describe("sizing", () => {
  const kw = (over: Partial<QuoteAnswers>) => ok(answers(over)).kw;

  it("puts small, low-loss homes in the 24 kW band", () => {
    expect(kw({ home: "flat", beds: 1 })).toBe(24);
    expect(kw({ home: "flat", beds: 2 })).toBe(24);
    expect(kw({ home: "terrace", beds: 1 })).toBe(24);
    expect(kw({ home: "terrace", beds: 2 })).toBe(24);
    expect(kw({ home: "bungalow", beds: 2 })).toBe(24);
  });

  it("puts the Sheffield median — a 3-bed semi — in the 30 kW band", () => {
    expect(kw({ home: "semi", beds: 3 })).toBe(30);
    expect(kw({ home: "terrace", beds: 3 })).toBe(30);
    expect(kw({ home: "detached", beds: 2 })).toBe(30);
    expect(kw({ home: "flat", beds: 5 })).toBe(30);
  });

  it("puts large, high-loss homes in the 35 kW band", () => {
    expect(kw({ home: "detached", beds: 4 })).toBe(35);
    expect(kw({ home: "detached", beds: 5 })).toBe(35);
    expect(kw({ home: "semi", beds: 5 })).toBe(35);
  });

  it("counts a third bathroom as extra demand, one band at most", () => {
    expect(kw({ home: "semi", beds: 3, baths: 1 })).toBe(30);
    expect(kw({ home: "semi", beds: 3, baths: 3 })).toBe(35);
    expect(kw({ home: "detached", beds: 5, baths: 3 })).toBe(35); // already capped
  });

  it("never returns a band outside 24 / 30 / 35", () => {
    for (const home of HOME_TYPES) {
      for (const beds of [1, 2, 3, 4, 5] as const) {
        for (const baths of [1, 2, 3] as const) {
          expect([24, 30, 35]).toContain(ok(answers({ home, beds, baths })).kw);
        }
      }
    }
  });
});

describe("combi vs system", () => {
  it("recommends a combi for a single-bathroom home", () => {
    expect(ok(answers({ baths: 1 })).type).toBe("combi");
  });

  it("forces a system boiler and cylinder once there are two or more bathrooms", () => {
    expect(ok(answers({ baths: 2 })).type).toBe("system");
    expect(ok(answers({ baths: 3 })).type).toBe("system");
    for (const home of HOME_TYPES) {
      for (const beds of [1, 2, 3, 4, 5] as const) {
        expect(ok(answers({ home, beds, baths: 2 })).type, `${home}/${beds}`).toBe("system");
      }
    }
  });

  it("explains the recommendation in words, so the number is never unexplained", () => {
    expect(ok(answers({ baths: 2 })).reason).toMatch(/bathroom/i);
    expect(ok(answers({ baths: 1 })).reason).toMatch(/combi/i);
  });
});

describe("extras", () => {
  it("adds nothing to a like-for-like combi swap that stays put", () => {
    expect(ok(answers({ current: "combi", staying: true })).extras).toEqual([]);
  });

  it("adds a back-boiler removal line", () => {
    const ids = ok(answers({ current: "back-boiler" })).extras.map((e) => e.id);
    expect(ids).toContain("back-boiler");
  });

  it("adds a relocation line when the boiler moves", () => {
    const ids = ok(answers({ staying: false })).extras.map((e) => e.id);
    expect(ids).toContain("relocation");
  });

  it("stacks back-boiler removal and relocation as two separate lines", () => {
    const extras = ok(answers({ current: "back-boiler", staying: false })).extras;
    expect(extras.map((e) => e.id).sort()).toEqual(["back-boiler", "relocation"]);
    expect(new Set(extras.map((e) => e.id)).size).toBe(extras.length);
  });

  it("adds cylinder removal only when a stored-hot-water home moves to a combi", () => {
    // 1 bathroom → combi recommended → the cylinder and loft tanks come out.
    expect(ok(answers({ current: "system", baths: 1 })).extras.map((e) => e.id)).toContain("cylinder");
    // 2 bathrooms → system stays → nothing to remove.
    expect(ok(answers({ current: "system", baths: 2 })).extras.map((e) => e.id)).not.toContain("cylinder");
  });

  it("adds a first-time-central-heating line when there is no wet system at all", () => {
    expect(ok(answers({ current: "none" })).extras.map((e) => e.id)).toContain("first-time");
  });

  it("prices every extra as a positive whole number of pence", () => {
    for (const current of ["combi", "system", "back-boiler", "none"] as const) {
      for (const staying of [true, false]) {
        for (const extra of ok(answers({ current, staying })).extras) {
          expect(Number.isInteger(extra.pricePence)).toBe(true);
          expect(extra.pricePence).toBeGreaterThan(0);
          expect(extra.label.length).toBeGreaterThan(8);
        }
      }
    }
  });
});

describe("prices", () => {
  it("returns exactly three tiers, in order", () => {
    const t = ok(answers()).tiers;
    expect(t).toHaveLength(3);
    expect(t.map((x) => x.id)).toEqual(["essential", "recommended", "best"]);
  });

  it("is monotonic Essential ≤ Recommended ≤ Best in every branch", () => {
    for (const home of HOME_TYPES) {
      for (const beds of [1, 2, 3, 4, 5] as const) {
        for (const baths of [1, 2, 3] as const) {
          for (const current of ["combi", "system", "back-boiler", "none"] as const) {
            for (const staying of [true, false]) {
              const [a, b, c] = ok(answers({ home, beds, baths, current, staying })).tiers;
              const where = `${home}/${beds}/${baths}/${current}/${staying}`;
              expect(a.pricePence, where).toBeLessThanOrEqual(b.pricePence);
              expect(b.pricePence, where).toBeLessThanOrEqual(c.pricePence);
              expect(a.totalPence, where).toBeLessThanOrEqual(b.totalPence);
              expect(b.totalPence, where).toBeLessThanOrEqual(c.totalPence);
            }
          }
        }
      }
    }
  });

  it("keeps every price an integer number of pence — no float money anywhere", () => {
    for (const home of HOME_TYPES) {
      for (const t of ok(answers({ home })).tiers) {
        for (const v of [t.pricePence, t.totalPence, t.monthlyPence]) {
          expect(Number.isInteger(v), `${home} ${t.id}`).toBe(true);
        }
      }
    }
  });

  it("makes the total the fitted price plus every extra, with nothing folded in silently", () => {
    const r = ok(answers({ current: "back-boiler", staying: false }));
    const extras = r.extras.reduce((n, e) => n + e.pricePence, 0);
    expect(extras).toBeGreaterThan(0);
    for (const t of r.tiers) expect(t.totalPence).toBe(t.pricePence + extras);
  });

  it("spreads the total over 24 months, rounded up to a whole pound", () => {
    for (const home of HOME_TYPES) {
      for (const current of ["combi", "back-boiler"] as const) {
        for (const t of ok(answers({ home, current })).tiers) {
          expect(t.monthlyPence % 100, "monthly must be a whole pound").toBe(0);
          expect(t.monthlyPence).toBe(Math.ceil(t.totalPence / 24 / 100) * 100);
          expect(t.monthlyPence * 24).toBeGreaterThanOrEqual(t.totalPence);
        }
      }
    }
  });

  it("charges more for a system installation than the same house on a combi", () => {
    const combi = ok(answers({ baths: 1, current: "combi" }));
    const system = ok(answers({ baths: 2, current: "combi" }));
    expect(system.type).toBe("system");
    expect(system.tiers[0].pricePence).toBeGreaterThan(combi.tiers[0].pricePence);
  });

  it("prices the illustrative 3-bed semi exactly as the price tickets on Home claim", () => {
    const r = ok(SAMPLE_ANSWERS);
    expect(r.type).toBe("combi");
    expect(r.kw).toBe(30);
    expect(r.tiers.map((t) => t.pricePence)).toEqual([189500, 234000, 289000]);
    expect(r.tiers.map((t) => t.monthlyPence)).toEqual([7900, 9800, 12100]);
    expect(r.extras).toEqual([]);
  });
});

describe("boilers", () => {
  it("names a real, orderable appliance on every tier and band", () => {
    for (const baths of [1, 2] as const) {
      for (const home of HOME_TYPES) {
        for (const t of ok(answers({ home, baths })).tiers) {
          expect(t.boiler, `${home}/${baths}/${t.id}`).toMatch(/\S+ \S+/);
          expect(t.includes.length).toBeGreaterThanOrEqual(3);
        }
      }
    }
  });

  it("increases the guarantee with the tier and never invents one longer than the maker offers", () => {
    for (const t of ok(answers()).tiers) {
      expect(t.guaranteeYears).toBeGreaterThanOrEqual(10);
      expect(t.guaranteeYears).toBeLessThanOrEqual(12);
    }
    expect(BOILERS.essential.guaranteeYears).toBeLessThanOrEqual(BOILERS.recommended.guaranteeYears);
  });
});

describe("url state", () => {
  it("round-trips a full set of answers through the query string", () => {
    const params = writeAnswers(SAMPLE_ANSWERS, 6);
    expect(params.get("step")).toBe("6");
    expect(readAnswers(params)).toEqual(SAMPLE_ANSWERS);
  });

  it("keeps a partly answered flow linkable and omits what is unanswered", () => {
    const params = writeAnswers({ home: "terrace" }, 1);
    expect(params.toString()).toBe("step=1&home=terrace");
    expect(readAnswers(params)).toEqual({ home: "terrace" });
  });

  it("ignores hand-edited rubbish in the URL rather than trusting it", () => {
    const params = new URLSearchParams("home=castle&beds=99&baths=0&current=nuclear&staying=maybe");
    expect(readAnswers(params)).toEqual({});
  });

  it("knows which question to open on", () => {
    expect(firstUnanswered({})).toBe(0);
    expect(firstUnanswered({ home: "semi" })).toBe(1);
    expect(firstUnanswered({ home: "semi", beds: 3, baths: 1, current: "combi" })).toBe(4);
    expect(firstUnanswered({ home: "semi", beds: 3, baths: 1, current: "combi", staying: false })).toBe(5);
    expect(firstUnanswered(SAMPLE_ANSWERS)).toBe(TOTAL_STEPS);
  });

  it("only reports complete when every question has an answer", () => {
    expect(isComplete(SAMPLE_ANSWERS)).toBe(true);
    expect(isComplete({ ...SAMPLE_ANSWERS, postcode: undefined })).toBe(false);
    // `staying: false` is a real answer and must not read as missing.
    expect(isComplete({ ...SAMPLE_ANSWERS, staying: false })).toBe(true);
  });
});

describe("advertised constants", () => {
  it("never advertises a lower price than the cheapest house can actually be quoted", () => {
    const cheapest = ok(answers({ home: "flat", beds: 1, baths: 1 }));
    expect(FROM_PENCE).toBe(cheapest.tiers[0].pricePence);
    for (const home of HOME_TYPES) {
      for (const beds of [1, 2, 3, 4, 5] as const) {
        expect(ok(answers({ home, beds })).tiers[0].pricePence).toBeGreaterThanOrEqual(FROM_PENCE);
      }
    }
  });

  it("exposes the Home tickets as a real priced quote, not a hand-typed copy", () => {
    expect(SAMPLE_QUOTE).toEqual(quote(SAMPLE_ANSWERS));
  });
});
