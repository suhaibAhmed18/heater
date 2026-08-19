/**
 * The fixed-price boiler quote — the whole commercial argument of this site, as one pure function.
 *
 * docs/design.md §9. Nothing here touches React, the DOM or the network: the hero starter, the
 * six-step flow on /quote and the three price tickets on Home are all views of `quote()`.
 * Money is integer PENCE everywhere; no component may do price arithmetic.
 *
 * Prices, boiler models and coverage are SAMPLE CONTENT — see docs/content-to-supply.md.
 */

// ---------------------------------------------------------------------------------------------
// Answers
// ---------------------------------------------------------------------------------------------

export const HOME_TYPES = ["terrace", "semi", "detached", "bungalow", "flat"] as const;
export type HomeType = (typeof HOME_TYPES)[number];

/** 5 means "5 or more". */
export type Beds = 1 | 2 | 3 | 4 | 5;
/** 3 means "3 or more". */
export type Baths = 1 | 2 | 3;
export type CurrentSystem = "combi" | "system" | "back-boiler" | "none";

export interface QuoteAnswers {
  home: HomeType;
  beds: Beds;
  baths: Baths;
  current: CurrentSystem;
  /** false = the new boiler goes somewhere else in the house. */
  staying: boolean;
  postcode: string;
}

/** The house the Home page prices publicly: the Sheffield median. */
export const SAMPLE_ANSWERS: QuoteAnswers = {
  home: "semi",
  beds: 3,
  baths: 1,
  current: "combi",
  staying: true,
  postcode: "S7 1FR",
};

// ---------------------------------------------------------------------------------------------
// Questions (shared by the hero starter and the six-step flow, so they can never drift apart)
// ---------------------------------------------------------------------------------------------

export interface Choice {
  value: string;
  label: string;
  hint?: string;
}

export interface Question {
  /** Matches the QuoteAnswers key and the URL parameter name. */
  key: "home" | "beds" | "baths" | "current" | "staying";
  legend: string;
  help: string;
  choices: Choice[];
}

export const QUESTIONS: Question[] = [
  {
    key: "home",
    legend: "What kind of home is it?",
    help: "Heat escapes a detached house faster than a mid-terrace, so this sets the size of the boiler.",
    choices: [
      { value: "terrace", label: "Terrace" },
      { value: "semi", label: "Semi-detached" },
      { value: "detached", label: "Detached" },
      { value: "bungalow", label: "Bungalow" },
      { value: "flat", label: "Flat" },
    ],
  },
  {
    key: "beds",
    legend: "How many bedrooms?",
    help: "A rough stand-in for the number of radiators we will be heating.",
    choices: [
      { value: "1", label: "1" },
      { value: "2", label: "2" },
      { value: "3", label: "3" },
      { value: "4", label: "4" },
      { value: "5", label: "5 or more" },
    ],
  },
  {
    key: "baths",
    legend: "How many bathrooms or showers?",
    help: "This is the question that decides combi versus cylinder — not the size of the house.",
    choices: [
      { value: "1", label: "1" },
      { value: "2", label: "2" },
      { value: "3", label: "3 or more" },
    ],
  },
  {
    key: "current",
    legend: "What have you got now?",
    help: "Only so we can price the removal honestly. Not knowing is fine — pick the closest.",
    choices: [
      { value: "combi", label: "A combi", hint: "One box, no tank" },
      { value: "system", label: "Boiler and hot-water cylinder", hint: "Airing cupboard tank" },
      { value: "back-boiler", label: "A back boiler", hint: "Behind the fireplace" },
      { value: "none", label: "Electric, or no heating", hint: "No radiators yet" },
    ],
  },
  {
    key: "staying",
    legend: "Is the boiler staying where it is?",
    help: "Moving it means new gas, flue and condensate runs, so it is priced as its own line.",
    choices: [
      { value: "yes", label: "Yes, same spot" },
      { value: "no", label: "No, move it" },
    ],
  },
];

export const TOTAL_STEPS = QUESTIONS.length + 1; // + the postcode

// ---------------------------------------------------------------------------------------------
// Postcode
// ---------------------------------------------------------------------------------------------

export type PostcodeParse =
  | { ok: true; postcode: string; district: string }
  | { ok: false; reason: string };

const FULL = /^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})$/;
const OUTWARD_ONLY = /^[A-Z]{1,2}\d[A-Z\d]?$/;

/**
 * Accepts "s7 1fr", "S7-1FR" or just the outward code "S7" — a coverage check only ever needs
 * the district, and asking for the full postcode before showing a price is a conversion tax.
 */
export function parsePostcode(raw: string): PostcodeParse {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!cleaned) return { ok: false, reason: "Enter your postcode so we can confirm we cover you." };
  const full = FULL.exec(cleaned);
  // The regex has two required capture groups, so both are present whenever it matches.
  if (full?.[1] && full[2]) return { ok: true, postcode: `${full[1]} ${full[2]}`, district: full[1] };
  if (OUTWARD_ONLY.test(cleaned)) return { ok: true, postcode: cleaned, district: cleaned };
  return { ok: false, reason: "That does not look like a UK postcode — try something like S7 1FR." };
}

/** district → the town we would name on the quote. */
const COVERAGE: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  const add = (town: string, prefix: string, from: number, to = from) => {
    for (let n = from; n <= to; n++) map[`${prefix}${n}`] = town;
  };
  add("Sheffield", "S", 1, 14);
  add("Sheffield", "S", 17);
  add("Sheffield", "S", 20);
  add("Sheffield", "S", 35, 36); // Stocksbridge and Penistone
  add("Dronfield", "S", 18);
  add("Eckington", "S", 21);
  add("Rotherham", "S", 25, 26);
  add("Rotherham", "S", 60, 66);
  add("Hope Valley", "S", 32, 33); // Hathersage
  add("Chesterfield", "S", 40, 45);
  add("Barnsley", "S", 70, 75);
  add("Worksop", "S", 80, 81);
  add("Doncaster", "DN", 1, 12);
  map.DE45 = "Bakewell";
  return map;
})();

export const isCovered = (district: string): boolean => district.toUpperCase() in COVERAGE;
export const townFor = (district: string): string => COVERAGE[district.toUpperCase()] ?? "";

// ---------------------------------------------------------------------------------------------
// Result
// ---------------------------------------------------------------------------------------------

export type TierId = "essential" | "recommended" | "best";
export type BoilerType = "combi" | "system";
export type KwBand = 24 | 30 | 35;

export interface Tier {
  id: TierId;
  name: string;
  /** Manufacturer and model, e.g. "Vaillant ecoTEC Plus 832". */
  boiler: string;
  guaranteeYears: number;
  /** Boiler supplied and fitted, inc. VAT. */
  pricePence: number;
  /** pricePence + every extra line. What actually lands on the invoice. */
  totalPence: number;
  /** totalPence over 24 months, rounded up to a whole pound. */
  monthlyPence: number;
  includes: string[];
}

export interface Extra {
  id: "back-boiler" | "cylinder" | "first-time" | "relocation";
  label: string;
  note: string;
  pricePence: number;
}

export interface QuoteOk {
  coverage: "inside";
  postcode: string;
  district: string;
  town: string;
  type: BoilerType;
  kw: KwBand;
  /** Plain-English sentence explaining the recommendation. Never show a number without it. */
  reason: string;
  tiers: [Tier, Tier, Tier];
  extras: Extra[];
}

export type QuoteResult =
  | QuoteOk
  | { coverage: "outside"; postcode: string; district: string }
  | { coverage: "invalid"; reason: string };

// ---------------------------------------------------------------------------------------------
// Sizing
// ---------------------------------------------------------------------------------------------

/** Rough heat-loss proxy. A real survey measures the fabric; this sizes the quote, not the system. */
const HOME_LOAD: Record<HomeType, number> = { flat: 0, terrace: 1, bungalow: 1, semi: 2, detached: 3 };

export function sizeKw(home: HomeType, beds: Beds, baths: Baths): KwBand {
  const score = HOME_LOAD[home] + (beds - 1) + (baths - 1);
  if (score <= 2) return 24;
  if (score <= 5) return 30;
  return 35;
}

/** Two bathrooms is where a combi starts losing the flow race, whatever the salesman says. */
export const recommendType = (baths: Baths): BoilerType => (baths >= 2 ? "system" : "combi");

// ---------------------------------------------------------------------------------------------
// Prices (SAMPLE CONTENT — docs/content-to-supply.md)
// ---------------------------------------------------------------------------------------------

/** Essential tier, combi, supplied and fitted inc. VAT. */
const BASE_PENCE: Record<KwBand, number> = { 24: 182_500, 30: 189_500, 35: 209_500 };
/** A system install adds a cylinder, a valve set and more pipework. */
const SYSTEM_UPLIFT_PENCE = 65_000;
const TIER_UPLIFT_PENCE: Record<TierId, number> = { essential: 0, recommended: 44_500, best: 99_500 };
const MONTHS = 24;

interface BoilerLine {
  name: string;
  guaranteeYears: number;
  /** Manufacturer + model for a band. */
  model: Record<BoilerType, Record<KwBand, string>>;
}

export const BOILERS: Record<TierId, BoilerLine> = {
  essential: {
    name: "Essential",
    guaranteeYears: 10,
    model: {
      combi: { 24: "Ideal Logic Max Combi 24", 30: "Ideal Logic Max Combi 30", 35: "Ideal Logic Max Combi 35" },
      system: { 24: "Ideal Logic Max System 24", 30: "Ideal Logic Max System 30", 35: "Ideal Logic Max System 30" },
    },
  },
  recommended: {
    name: "Recommended",
    guaranteeYears: 12,
    model: {
      combi: { 24: "Vaillant ecoTEC Plus 826", 30: "Vaillant ecoTEC Plus 832", 35: "Vaillant ecoTEC Plus 838" },
      system: { 24: "Vaillant ecoTEC Plus 615", 30: "Vaillant ecoTEC Plus 618", 35: "Vaillant ecoTEC Plus 630" },
    },
  },
  best: {
    name: "Best",
    guaranteeYears: 12,
    model: {
      combi: {
        24: "Worcester Bosch Greenstar 8000 Life 25",
        30: "Worcester Bosch Greenstar 8000 Life 30",
        35: "Worcester Bosch Greenstar 8000 Life 35",
      },
      system: {
        24: "Worcester Bosch Greenstar 8000 Life System 25",
        30: "Worcester Bosch Greenstar 8000 Life System 30",
        35: "Worcester Bosch Greenstar 8000 Life System 35",
      },
    },
  },
};

function includesFor(id: TierId, type: BoilerType): string[] {
  const shared = ["Old boiler removed, taken away and recycled", "Registered with Gas Safe, certificate emailed the same day"];
  if (id === "essential") {
    return ["Flue, magnetic filter and wireless room thermostat", "Chemical flush and inhibitor on the whole system", ...shared];
  }
  if (id === "recommended") {
    return [
      "Everything in Essential",
      "Smart thermostat you can set from your phone",
      "Full power-flush, not just a chemical clean",
      ...shared.slice(0, 1),
    ];
  }
  return [
    "Everything in Recommended",
    type === "combi" ? "High flow rate — a shower and a tap at once" : "Unvented 210 L cylinder, mains-pressure showers",
    "Weather compensation sensor, fitted and set up",
    "Two annual services included, booked for you",
  ];
}

function extrasFor(answers: QuoteAnswers, type: BoilerType): Extra[] {
  const out: Extra[] = [];
  if (answers.current === "back-boiler") {
    out.push({
      id: "back-boiler",
      label: "Back boiler removed, fireplace opening made good",
      note: "Two engineers for a day: the old unit comes out of the chimney breast and the opening is boarded and plastered.",
      pricePence: 52_000,
    });
  }
  if (answers.current === "system" && type === "combi") {
    out.push({
      id: "cylinder",
      label: "Cylinder and loft tanks removed, airing cupboard freed up",
      note: "Includes capping the old feed and expansion pipework and making the loft boards good.",
      pricePence: 48_000,
    });
  }
  if (answers.current === "none") {
    out.push({
      id: "first-time",
      label: "First-time central heating: gas run, pipework and radiators",
      note: "Priced on eight radiators. We confirm the count on a free video call before you commit to anything.",
      pricePence: 145_000,
    });
  }
  if (!answers.staying) {
    out.push({
      id: "relocation",
      label: "Boiler moved to a new position",
      note: "New gas, flue and condensate runs, and the old position made good.",
      pricePence: 39_500,
    });
  }
  return out;
}

function reasonFor(type: BoilerType, kw: KwBand, baths: Baths, home: HomeType): string {
  const house = home === "flat" ? "flat" : `${home === "semi" ? "semi-detached" : home} house`;
  if (type === "combi") {
    return `A ${kw} kW combi. One bathroom in a ${house} means there is nothing to gain from storing hot water — a combi heats it as you draw it, and you get the airing cupboard back.`;
  }
  return `A ${kw} kW system boiler with a hot-water cylinder. With ${baths === 3 ? "three or more" : baths} bathrooms, a combi runs out of flow when two of them are in use — stored water does not.`;
}

// ---------------------------------------------------------------------------------------------
// The function
// ---------------------------------------------------------------------------------------------

export function quote(answers: QuoteAnswers): QuoteResult {
  const pc = parsePostcode(answers.postcode);
  if (!pc.ok) return { coverage: "invalid", reason: pc.reason };
  if (!isCovered(pc.district)) return { coverage: "outside", postcode: pc.postcode, district: pc.district };

  const type = recommendType(answers.baths);
  const kw = sizeKw(answers.home, answers.beds, answers.baths);
  const extras = extrasFor(answers, type);
  const extrasPence = extras.reduce((n, e) => n + e.pricePence, 0);
  const base = BASE_PENCE[kw] + (type === "system" ? SYSTEM_UPLIFT_PENCE : 0);

  const tier = (id: TierId): Tier => {
    const pricePence = base + TIER_UPLIFT_PENCE[id];
    const totalPence = pricePence + extrasPence;
    return {
      id,
      name: BOILERS[id].name,
      boiler: BOILERS[id].model[type][kw],
      guaranteeYears: BOILERS[id].guaranteeYears,
      pricePence,
      totalPence,
      monthlyPence: Math.ceil(totalPence / MONTHS / 100) * 100,
      includes: includesFor(id, type),
    };
  };

  return {
    coverage: "inside",
    postcode: pc.postcode,
    district: pc.district,
    town: townFor(pc.district),
    type,
    kw,
    reason: reasonFor(type, kw, answers.baths, answers.home),
    tiers: [tier("essential"), tier("recommended"), tier("best")],
    extras,
  };
}

// ---------------------------------------------------------------------------------------------
// URL state — the flow is linkable and the back button works, so there is no store
// ---------------------------------------------------------------------------------------------

const isHome = (v: string): v is HomeType => (HOME_TYPES as readonly string[]).includes(v);
const inRange = (v: string, max: number): number | undefined => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 1 && n <= max ? n : undefined;
};

/** Reads whatever is valid out of the query string and ignores the rest. Never throws. */
export function readAnswers(params: URLSearchParams): Partial<QuoteAnswers> {
  const out: Partial<QuoteAnswers> = {};
  const home = params.get("home");
  if (home && isHome(home)) out.home = home;
  const beds = inRange(params.get("beds") ?? "", 5);
  if (beds) out.beds = beds as Beds;
  const baths = inRange(params.get("baths") ?? "", 3);
  if (baths) out.baths = baths as Baths;
  const current = params.get("current");
  if (current === "combi" || current === "system" || current === "back-boiler" || current === "none") out.current = current;
  const staying = params.get("staying");
  if (staying === "yes") out.staying = true;
  if (staying === "no") out.staying = false;
  const postcode = params.get("postcode");
  if (postcode) out.postcode = postcode.slice(0, 10);
  return out;
}

/** Serialises answers back into a query string, omitting anything not yet answered. */
export function writeAnswers(a: Partial<QuoteAnswers>, step: number): URLSearchParams {
  const p = new URLSearchParams();
  p.set("step", String(step));
  if (a.home) p.set("home", a.home);
  if (a.beds) p.set("beds", String(a.beds));
  if (a.baths) p.set("baths", String(a.baths));
  if (a.current) p.set("current", a.current);
  if (a.staying !== undefined) p.set("staying", a.staying ? "yes" : "no");
  if (a.postcode) p.set("postcode", a.postcode);
  return p;
}

/** True once every question has an answer, so the result can be priced. */
export function isComplete(a: Partial<QuoteAnswers>): a is QuoteAnswers {
  return Boolean(a.home && a.beds && a.baths && a.current && a.staying !== undefined && a.postcode);
}

/** The index of the first unanswered question, or TOTAL_STEPS when the flow is done. */
export function firstUnanswered(a: Partial<QuoteAnswers>): number {
  for (const [i, question] of QUESTIONS.entries()) {
    const key = question.key;
    if (key === "staying" ? a.staying === undefined : a[key] === undefined) return i;
  }
  return a.postcode ? TOTAL_STEPS : QUESTIONS.length;
}

// ---------------------------------------------------------------------------------------------
// Two derived constants so no component ever hard-codes a price
// ---------------------------------------------------------------------------------------------

/** The lowest fitted price the site is allowed to advertise: 24 kW combi, Essential, no extras. */
export const FROM_PENCE: number = BASE_PENCE[24] + TIER_UPLIFT_PENCE.essential;

/** The three tickets Home shows before anyone has answered anything. */
export const SAMPLE_QUOTE: QuoteOk = (() => {
  const r = quote(SAMPLE_ANSWERS);
  if (r.coverage !== "inside") throw new Error("SAMPLE_ANSWERS must produce a priced quote");
  return r;
})();
