/**
 * The four service pages and the price menu, as data. One record per page keeps every
 * service page identical in structure and different in substance — and lets `/services`,
 * the related-services rail and the JSON-LD builders read the same source.
 *
 * SAMPLE CONTENT: prices, boiler models and the £85/£65/£75 figures are placeholders that
 * read like a finished site. See docs/content-to-supply.md.
 */

export interface ServiceStep {
  title: string;
  body: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface ServiceContent {
  slug: string;
  path: string;
  /** Short label for cards and the related rail. */
  label: string;
  eyebrow: string;
  h1: string;
  lead: string;
  /** The headline number for this service, and the words welded to it. */
  price: { figure: string; qualifier: string };
  image: { src: string; alt: string; width: number; height: number };
  included: string[];
  steps: ServiceStep[];
  faqs: Faq[];
  /** Slugs of the other services shown at the bottom. */
  related: string[];
  /** schema.org serviceType. */
  serviceType: string;
}

export const SERVICES: ServiceContent[] = [
  {
    slug: "new-boiler",
    path: "/services/new-boiler",
    label: "New boiler installation",
    eyebrow: "New boiler · fixed price online",
    h1: "New boilers, fitted for the price on the screen.",
    lead: "Six questions, three prices, and the middle one is what most Sheffield houses take. No survey visit, no salesman on your sofa, and the number you accept is the number on the invoice.",
    price: { figure: "from £1,825", qualifier: "supplied and fitted, inc. VAT" },
    image: {
      src: "/images/radiator-05.webp",
      alt: "A white wall-hung combi boiler above oak kitchen units in a bright Sheffield kitchen",
      width: 1600,
      height: 1068,
    },
    included: [
      "A Gas Safe engineer on site by 8am, and usually away by mid-afternoon",
      "Flue, magnetic filter and a wireless or smart room thermostat",
      "Chemical flush and inhibitor — a full power flush on Recommended and Best",
      "The old boiler removed, taken away and recycled",
      "Building notice registered with Gas Safe, certificate emailed the same day",
      "Your manufacturer guarantee registered for you: 10 or 12 years, parts and labour",
      "Everything made good — no bare pipework, no holes left in the plaster",
    ],
    steps: [
      {
        title: "Answer six questions",
        body: "What kind of house, how many bedrooms and bathrooms, what you have now, whether the boiler is staying put, and your postcode. Two minutes, no phone call, nothing to install.",
      },
      {
        title: "Pick one of three prices",
        body: "Essential, Recommended or Best. Each one shows the boiler by name, the fitted price inc. VAT, the monthly figure over 24 months at 0%, and how long the guarantee runs.",
      },
      {
        title: "Pick your day",
        body: "Most installations happen inside the week. One of our four engineers arrives at eight, and your guarantee is registered with the manufacturer before they leave.",
      },
    ],
    faqs: [
      {
        q: "Is the price really fixed?",
        a: "Yes. The price you accept is the price we invoice. The only thing that changes it is something nobody could have seen beforehand — an unsafe gas supply, or asbestos in the flue route. If we find one, we stop, show you, and quote it as its own line before carrying on.",
      },
      {
        q: "Which tier do people actually pick?",
        a: "About two thirds take Recommended, because twelve years of parts and labour on a Vaillant works out cheaper over its life than ten on the least expensive box we fit. If you are selling inside five years, Essential is the sensible answer and we will say so.",
      },
      {
        q: "How long does it take?",
        a: "A like-for-like combi swap is a day. Moving the boiler, or converting from a cylinder or a back boiler, is usually two. We tell you which before you book, and we never leave you without hot water overnight.",
      },
      {
        q: "What if my house needs something the six questions did not ask about?",
        a: "Ring 0114 496 0842 or book a free video call. Ten minutes on a video call is better for both of us than a price we cannot honour when we arrive.",
      },
      {
        q: "Do I have to take the finance?",
        a: "No. 0% over 24 months exists because £2,340 in one go is a lot of money; card or bank transfer on the day is just as welcome. Finance is subject to status and we are a credit broker, not a lender.",
      },
    ],
    related: ["boiler-service-repair", "central-heating", "heat-pump-ready"],
    serviceType: "Boiler installation",
  },
  {
    slug: "boiler-service-repair",
    path: "/services/boiler-service-repair",
    label: "Boiler service & repair",
    eyebrow: "Service & repair · 24-hour line",
    h1: "Broken today, or serviced before it breaks.",
    lead: "An £85 annual service, a £65 diagnostic that comes off the repair, and a 24-hour line for the February nights when the heating stops and the house has a baby in it.",
    price: { figure: "£85", qualifier: "annual service · £65 diagnostic" },
    image: {
      src: "/images/engineer-02.webp",
      alt: "An engineer's gloved hands working on the internal components of a gas boiler",
      width: 1600,
      height: 1200,
    },
    included: [
      "Annual service: full strip-down clean, gas rate, flue gas analysis and every safety check",
      "£65 diagnostic call-out, taken off the bill the moment you go ahead with the repair",
      "Parts priced and shown to you before anything is fitted",
      "A stocked van — most common Ideal, Vaillant, Worcester and Baxi parts fitted on the first visit",
      "A twelve-month guarantee on every repair we carry out",
      "A 24-hour breakdown line answered by an engineer, not a call centre",
    ],
    steps: [
      {
        title: "Call, or book online",
        body: "0114 496 0842, answered by one of the four engineers or by Dawn in the office. Tell us the make and the fault code if the display is showing one — it usually tells us what to bring.",
      },
      {
        title: "We turn up with the part",
        body: "Same day for a no-heat call between October and March if you ring before 2pm, next working day otherwise. Households with someone over 70 or under 2 go to the front of the queue.",
      },
      {
        title: "A fixed price, or an honest answer",
        body: "If the repair would cost more than a third of a new boiler, we say so and put the fixed installation price next to it. Then you choose — we do not decide that for you.",
      },
    ],
    faqs: [
      {
        q: "What does a no-heat call actually get me?",
        a: "A same-day visit between October and March if you call before 2pm, and a slot the next morning if you call later. There is no premium for evenings or weekends on the breakdown line — the £65 diagnostic is the same figure whenever you ring.",
      },
      {
        q: "Do you charge a call-out on top of the repair?",
        a: "£65 to come out and diagnose it. That comes off the bill if you go ahead, so on every job we actually fix, the diagnostic is free.",
      },
      {
        q: "Is an annual service worth £85?",
        a: "It is what keeps a twelve-year guarantee valid. Every manufacturer requires an annual service, and a missed one is the most common reason a warranty claim gets refused — which is a far more expensive conversation than £85.",
      },
      {
        q: "Do you do landlord gas safety certificates?",
        a: "Yes. £75 for a CP12 on one appliance, or £95 with the annual boiler service done at the same visit. We email the certificate to you and to the tenant, and we diarise next year's for you.",
      },
    ],
    related: ["new-boiler", "central-heating", "heat-pump-ready"],
    serviceType: "Boiler repair",
  },
  {
    slug: "central-heating",
    path: "/services/central-heating",
    label: "Central heating & radiators",
    eyebrow: "Central heating · radiators · controls",
    h1: "The radiators, not just the boiler.",
    lead: "A new boiler on a sludged system is a new boiler that fails early. We flush it, balance it and re-size the parts everybody else leaves exactly as they found them.",
    price: { figure: "from £480", qualifier: "power flush · radiators from £185" },
    image: {
      src: "/images/radiator-03.webp",
      alt: "A white column radiator under a tall sash window in a bright Victorian room",
      width: 1600,
      height: 2397,
    },
    included: [
      "Power flush with a magnetic filter fitted, from £480 for up to ten radiators",
      "Radiators replaced from £185 fitted, like-for-like",
      "Thermostatic valves on every radiator except the one sharing a room with the thermostat",
      "The system balanced on flow and return — and the figures written down before we leave",
      "Smart controls fitted and paired to your phone: Hive, Nest or tado°",
      "Full system upgrades: pipework re-run, radiators sized room by room",
    ],
    steps: [
      {
        title: "We measure the rooms",
        body: "Not a rule of thumb. Every room gets a heat-loss figure, and that is what tells us whether the radiator in it is undersized. In a Sheffield stone terrace, it usually is.",
      },
      {
        title: "We clean the system properly",
        body: "A power flush moves the sludge out; a magnetic filter stops it coming back. Both, or neither — a filter fitted to a dirty system simply fills up and stops working.",
      },
      {
        title: "We balance it and write it down",
        body: "Flow and return temperatures for every radiator, on a sheet you keep. It is the difference between a warm house and a warm hallway with cold bedrooms above it.",
      },
    ],
    faqs: [
      {
        q: "How do I know if my system needs flushing?",
        a: "Cold at the bottom of a radiator while the top is hot, bleeding them more than once a year, or black water when you do. Any one of those is sludge, and it is the thing that shortens a boiler's life more than anything else.",
      },
      {
        q: "Can you just swap one radiator?",
        a: "Yes — £185 fitted for a like-for-like panel radiator, more for a column or designer one. If the pipe centres do not line up we will tell you on the phone that it is really a two-hour job, rather than on the day.",
      },
      {
        q: "Are smart controls worth the money?",
        a: "In a house that sits empty during the day, yes, and they usually pay for themselves inside two winters. In a house that is occupied all day, honestly, a decent programmable thermostat does the same job for a third of the price.",
      },
      {
        q: "Will bigger radiators make my boiler cheaper to run?",
        a: "Yes. Bigger radiators let a condensing boiler run at a lower flow temperature, which is the only condition under which it actually condenses. It is also exactly what makes a house heat-pump ready later.",
      },
    ],
    related: ["new-boiler", "heat-pump-ready", "boiler-service-repair"],
    serviceType: "Central heating installation",
  },
  {
    slug: "heat-pump-ready",
    path: "/services/heat-pump-ready",
    label: "Heat-pump-ready heating",
    eyebrow: "Heat-pump ready · written report",
    h1: "A boiler now, without ruling out a heat pump.",
    lead: "Most Sheffield houses are not ready for a heat pump yet. That is not a reason to fit heating that guarantees they never will be.",
    price: { figure: "£0", qualifier: "readiness report with every installation" },
    image: {
      src: "/images/heatpump-01.webp",
      alt: "An air source heat pump unit standing against the brick wall of a domestic house",
      width: 1600,
      height: 1203,
    },
    included: [
      "Radiators sized for a 45°C flow temperature, not 70°C — the sizing a heat pump needs",
      "22mm primary pipework wherever the run allows, so it never needs doing twice",
      "Cylinder position and space planned in, even if you are not fitting one yet",
      "A written heat-pump readiness report with every installation: what is done, what is left",
      "Straight advice about insulation first — loft, then cavities, then heating",
      "Air source heat pump installation, and the Boiler Upgrade Scheme paperwork, when you are ready",
    ],
    steps: [
      {
        title: "We survey what you already have",
        body: "Radiator sizes, pipe diameters, loft and cavity insulation, and where a cylinder and an outdoor unit could physically go without ruining the back of the house.",
      },
      {
        title: "We fit the boiler you need now",
        body: "Sized correctly for the house as it stands today, with radiators and pipework specified for a 45°C flow temperature rather than the 70°C most installers still assume.",
      },
      {
        title: "You keep the report",
        body: "One page. What is already heat-pump ready, what is not, and what finishing the job would cost — so the decision is yours to make in five years' time, not ours to make for you now.",
      },
    ],
    faqs: [
      {
        q: "Should I just get a heat pump now instead?",
        a: "If your loft and cavities are insulated, your radiators are generous and there is somewhere for a cylinder — quite possibly, and the Boiler Upgrade Scheme grant is worth having. If you are in a solid-wall terrace with small radiators, a heat pump today would be expensive to run and you would not thank us for selling you one.",
      },
      {
        q: "Does heat-pump-ready cost more?",
        a: "Usually nothing at all on the boiler itself. Where it costs is radiators: budget £185 for each one that needs to go up a size, and we tell you exactly which ones before you commit.",
      },
      {
        q: "Do you install heat pumps yourselves?",
        a: "Yes, air source. We would rather do the readiness work first and the heat pump second than fit a heat pump that disappoints you in January and sours you on the technology for good.",
      },
      {
        q: "What is the Boiler Upgrade Scheme?",
        a: "A government grant towards an air source heat pump in England and Wales. We handle the application, and it comes off your price rather than being something you have to claim back afterwards.",
      },
    ],
    related: ["new-boiler", "central-heating", "boiler-service-repair"],
    serviceType: "Heat pump installation",
  },
];

export const serviceBySlug = (slug: string): ServiceContent | undefined =>
  SERVICES.find((s) => s.slug === slug);

// ---------------------------------------------------------------------------------------------
// The price menu — graft from direction 2 "Hearth" (docs/judgement.md).
// One line, one number, no asterisk. `included` prints as a word, in copper, not as £0.
// ---------------------------------------------------------------------------------------------

export interface MenuItem {
  label: string;
  price: string;
  note?: string;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

export const PRICE_MENU: MenuGroup[] = [
  {
    title: "Boilers, supplied and fitted",
    items: [
      { label: "Combi boiler, like-for-like swap", price: "from £1,825", note: "24 kW · Ideal Logic Max" },
      { label: "System boiler and unvented cylinder", price: "from £2,475", note: "Two bathrooms and up" },
      { label: "Back boiler removed and converted to a combi", price: "from £2,345", note: "Two days on site" },
      { label: "Moving the boiler to a different room", price: "£395", note: "New gas, flue and condensate runs" },
      { label: "Old boiler removed, taken away and recycled", price: "included" },
      { label: "Gas Safe building notice and certificate", price: "included" },
    ],
  },
  {
    title: "Servicing, safety and repairs",
    items: [
      { label: "Annual boiler service", price: "£85" },
      { label: "Landlord gas safety certificate (CP12)", price: "£75", note: "One appliance" },
      { label: "CP12 and the annual service, same visit", price: "£95" },
      { label: "Repair diagnostic call-out", price: "£65", note: "Comes off the repair" },
      { label: "24-hour breakdown line", price: "included" },
    ],
  },
  {
    title: "Heating, radiators and controls",
    items: [
      { label: "Power flush, up to ten radiators", price: "£480" },
      { label: "Radiator replaced, like-for-like", price: "£185" },
      { label: "Magnetic filter fitted to an existing boiler", price: "£145" },
      { label: "Smart thermostat, supplied and fitted", price: "£265", note: "Hive, Nest or tado°" },
      { label: "Written heat-pump readiness report", price: "included" },
      { label: "Making good after we finish", price: "included" },
    ],
  },
];
