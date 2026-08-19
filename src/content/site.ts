/**
 * The ONE place business facts live. Every component, schema builder and the
 * sitemap read from here. A real client replaces these values — nothing else.
 *
 * Seven Hills Heating — fictional Sheffield heating engineer (Gas Safe-style
 * wording, no real registration numbers). See docs/content-to-supply.md.
 */

export type Day = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export interface Hours {
  day: Day;
  /** "HH:MM" 24h, or null when closed that day. */
  open: string | null;
  close: string | null;
}

export const site = {
  name: "Seven Hills Heating",
  legalName: "Seven Hills Heating Ltd",
  tagline: "A fixed price for your new boiler in two minutes — fitted by a Sheffield engineer you can name.",
  /** Canonical origin without trailing slash. Used for canonical URLs, sitemap, OG. */
  url: "https://sevenhillsheating.example",
  locale: "en-GB" as "en-US" | "en-GB" | "en-AE" | "en-AU",
  currency: "GBP" as "USD" | "GBP" | "AED" | "AUD",
  // 0114 496 xxxx is Ofcom's reserved drama range for Sheffield — cannot collide with a live number.
  phone: { display: "0114 496 0842", e164: "+441144960842" },
  email: "hello@sevenhillsheating.example",
  address: {
    street: "Unit 4, Abbeydale Works, 452 Abbeydale Road",
    city: "Sheffield",
    region: "South Yorkshire",
    postcode: "S7 1FR",
    country: "GB",
  },
  geo: { lat: 53.3547, lng: -1.4869 },
  hours: [
    { day: "Mon", open: "07:30", close: "18:00" },
    { day: "Tue", open: "07:30", close: "18:00" },
    { day: "Wed", open: "07:30", close: "18:00" },
    { day: "Thu", open: "07:30", close: "18:00" },
    { day: "Fri", open: "07:30", close: "18:00" },
    { day: "Sat", open: "08:00", close: "14:00" },
    { day: "Sun", open: null, close: null },
  ] satisfies Hours[] as Hours[],
  /** True when the trade offers a 24/7 emergency line — drives the sticky call bar. */
  emergency24h: true,
  serviceAreas: [
    "Sheffield",
    "Rotherham",
    "Chesterfield",
    "Dronfield",
    "Barnsley",
    "Doncaster",
    "Worksop",
    "Stocksbridge",
    "Penistone",
    "Hathersage",
    "Bakewell",
    "Eckington",
  ] as string[],
  social: {
    google: "https://maps.google.com/?q=Seven+Hills+Heating+Sheffield",
    facebook: "https://facebook.com/sevenhillsheating",
    instagram: "https://instagram.com/sevenhillsheating",
  } as { facebook?: string; instagram?: string; google?: string; linkedin?: string },
  /** Fictional licence / registration lines shown under the logo and in the footer. */
  credentials: [
    "Gas Safe registered business — registration number on every engineer's ID card",
    "Manufacturer-trained installers — up to 12-year parts & labour guarantees on the boilers we fit",
    "£5m public liability insurance · 12-month workmanship guarantee on every job",
    "Vetted-trader scheme member · finance subject to status, credit broker not lender",
  ] as string[],
  /** Year the fictional business started; used for "since" copy and schema. */
  foundingYear: 2011,
};

export type Site = typeof site;
