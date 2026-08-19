/**
 * Proof: the four engineers, the reviews and the questions people ask before they book.
 *
 * SAMPLE CONTENT — every name, suburb, quote and rating is a placeholder written to read
 * like a finished site. docs/content-to-supply.md lists what a real client swaps in.
 *
 * Engineers carry INITIALS, not photographs: the library has no consistent portrait set, and
 * mixing a designed avatar with a stock face in one block is the fastest way to look fake
 * (docs/design.md §7.2).
 */

export interface Engineer {
  name: string;
  initials: string;
  role: string;
  since: number;
  /** The Sheffield suburb this engineer covers most. */
  patch: string;
  /** A line from a customer on that engineer's own patch — the local firm's whole advantage. */
  quote: string;
  quoteBy: string;
}

export const ENGINEERS: Engineer[] = [
  {
    name: "Marcus Rowley",
    initials: "MR",
    role: "Lead installer · founded the firm",
    since: 2011,
    patch: "Nether Edge",
    quote:
      "He talked me out of the expensive one. Said the house did not need it and the guarantee was the same. Who does that?",
    quoteBy: "Helen T., Nether Edge",
  },
  {
    name: "Dan Okafor",
    initials: "DO",
    role: "Installer · Gas Safe since 2014",
    since: 2016,
    patch: "Woodseats",
    quote:
      "Arrived at eight, gone by three, and you could not tell anyone had been in the kitchen. The price was the price he quoted online.",
    quoteBy: "Rob M., Woodseats",
  },
  {
    name: "Priya Shah",
    initials: "PS",
    role: "Service and repair engineer",
    since: 2018,
    patch: "Hillsborough",
    quote:
      "No heat on the Sunday of a bank holiday with a six-week-old in the house. She was here by eleven and it was a £90 fan.",
    quoteBy: "Aisha K., Hillsborough",
  },
  {
    name: "Callum Beattie",
    initials: "CB",
    role: "Installer · heat-pump lead",
    since: 2019,
    patch: "Crookes",
    quote:
      "I asked about a heat pump and he said not yet, insulate first, here is the report. Booked him for the boiler on the spot.",
    quoteBy: "Stephen P., Crookes",
  },
];

export const RATING = { value: 4.9, count: 612 };

export type ReviewTag = "New boiler" | "Service & repair" | "Central heating" | "Heat-pump ready";

export interface Review {
  name: string;
  suburb: string;
  tag: ReviewTag;
  rating: 4 | 5;
  /** ISO date — rendered with the en-GB long month. */
  date: string;
  body: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Helen Truscott",
    suburb: "Nether Edge",
    tag: "New boiler",
    rating: 5,
    date: "2026-07-12",
    body: "Six questions online on the Sunday, a price on the screen, fitted on the Thursday. Marcus actually talked me down a tier — said the house did not need the top boiler and the guarantee was identical. The invoice matched the website to the penny.",
  },
  {
    name: "Rob Marsden",
    suburb: "Woodseats",
    tag: "New boiler",
    rating: 5,
    date: "2026-06-28",
    body: "Back boiler out, combi in the kitchen, two days as promised. Dan boarded and plastered the fireplace opening so well the decorator asked who had done it. No surprises, no extras at the end.",
  },
  {
    name: "Aisha Khan",
    suburb: "Hillsborough",
    tag: "Service & repair",
    rating: 5,
    date: "2026-08-02",
    body: "No heat and no hot water on a bank holiday Sunday with a six-week-old baby. Priya was here by eleven, diagnosed a failed fan, had one on the van. £65 diagnostic came off the bill.",
  },
  {
    name: "Stephen Pollard",
    suburb: "Crookes",
    tag: "Heat-pump ready",
    rating: 5,
    date: "2026-05-19",
    body: "I went in wanting a heat pump. Callum said not yet, do the loft first, and gave me a one-page report showing exactly what my house would need. Refreshing to be told no by someone who could have taken my money.",
  },
  {
    name: "Julia Ennis",
    suburb: "Dore",
    tag: "Central heating",
    rating: 5,
    date: "2026-04-30",
    body: "Power flush and four radiators up a size. The back bedroom has been cold for eleven years and it is not any more. They left me the balancing figures on a sheet, which nobody has ever done before.",
  },
  {
    name: "Danny Whitehouse",
    suburb: "Walkley",
    tag: "New boiler",
    rating: 5,
    date: "2026-07-30",
    body: "Priced it at half past ten at night, booked it before bed, fitted the following Tuesday. The 0% over two years made it possible at all. Nobody rang me to upsell anything, which was the bit I had been dreading.",
  },
  {
    name: "Marion Blakey",
    suburb: "Chesterfield",
    tag: "Service & repair",
    rating: 5,
    date: "2026-03-11",
    body: "Annual service, £85, exactly as advertised. Full strip down and clean, showed me the flue gas readings and explained what they meant instead of just waving a certificate at me.",
  },
  {
    name: "Owen Radcliffe",
    suburb: "Totley",
    tag: "Central heating",
    rating: 4,
    date: "2026-02-24",
    body: "Excellent work on the radiators and the balancing. Marked down only because the first appointment slipped by a day when a breakdown job overran — they rang me themselves rather than leaving me waiting, mind.",
  },
  {
    name: "Sunita Rai",
    suburb: "Broomhill",
    tag: "New boiler",
    rating: 5,
    date: "2026-06-05",
    body: "Landlord, four properties. I have used the big online outfits and this is better: the same fixed price, but the same four engineers each time and someone who answers the phone in Sheffield.",
  },
  {
    name: "Peter Greaves",
    suburb: "Rotherham",
    tag: "Service & repair",
    rating: 5,
    date: "2026-01-18",
    body: "Boiler died on the coldest night of the year. On site the next morning, part fitted by lunchtime, and they told me straight that at fourteen years old I should be budgeting for a new one rather than another repair.",
  },
  {
    name: "Claire Bousfield",
    suburb: "Hathersage",
    tag: "Heat-pump ready",
    rating: 5,
    date: "2026-05-02",
    body: "New boiler, radiators sized for 45 degrees, 22mm pipework where it mattered. When we do put a heat pump in, most of the expensive work is already done. Nobody else we asked even mentioned it.",
  },
  {
    name: "Gareth Lomas",
    suburb: "Dronfield",
    tag: "Central heating",
    rating: 5,
    date: "2026-08-09",
    body: "Smart thermostat and a magnetic filter on an existing boiler. Two hours, £410 all in, and they showed me how to use the app rather than assuming I would work it out.",
  },
];

/** Questions people ask before they will trust a price on a screen. */
export const HOME_FAQS = [
  {
    q: "How can you price a boiler without seeing my house?",
    a: "Because the six questions cover the things that actually change the price: the heat loss of the building, the number of bathrooms, what is coming out, and whether it is moving. A survey visit exists to sell you something, not to measure something. If your house has a genuine complication, we would rather find it on a free ten-minute video call than pretend it does not exist.",
  },
  {
    q: "What could make the price go up on the day?",
    a: "Two things, and only two: an unsafe existing gas supply, or asbestos in the flue route. Both are rare, both are dangerous to ignore, and if we find either we stop, show you, and quote it as its own line before we carry on. Nothing else moves the number you accepted.",
  },
  {
    q: "Are you actually Gas Safe registered?",
    a: "Yes, as a business, and every engineer carries their own ID card with their registration number and the appliance types they are qualified for. Ask to see it at the door — you are entitled to, and a good engineer will already be holding it out.",
  },
  {
    q: "How quickly can you fit it?",
    a: "Most installations happen within the week, and we hold two slots each week for households with no heat at all. Booking is a day you pick from a calendar, not a promise to ring you back with one.",
  },
  {
    q: "What happens if something goes wrong afterwards?",
    a: "The manufacturer guarantee covers parts and labour for ten or twelve years depending on the boiler, and we register it for you on the day. On top of that, our own workmanship guarantee runs for twelve months and covers anything we did rather than anything the boiler did.",
  },
];

/** The words under the header — direction 3's promise ticker, without the marquee. */
export const PROMISES = [
  "Fixed price online",
  "No survey visit",
  "Fitted within the week",
  "Gas Safe registered",
];
