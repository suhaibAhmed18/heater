/**
 * The single source of truth for routes.
 *
 * Read by: src/router.tsx (paths), scripts/sitemap.mjs (URLs), the header/footer
 * navigation, and _tools/audit.mjs (which visits every entry). Dynamic pages are
 * listed with CONCRETE params (e.g. `/services/new-boiler`), because a sitemap and
 * an audit both need real URLs. Keep titles ≤ 60 chars and descriptions ≤ 155.
 *
 * The primary nav is the four things a Sheffield household actually searches for plus the
 * proof page — not a generic "Services" dropdown. `/services` is the price hub, reachable
 * from the footer, the Home price menu and every service page.
 */

export interface RouteMeta {
  path: string;
  /** Page-specific title; the brand suffix is added by <Meta>. */
  title: string;
  description: string;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: number;
  /** Excluded from sitemap and gets <meta name="robots" content="noindex">. */
  noindex?: boolean;
  /** Show in the primary navigation, in this order. */
  nav?: { label: string; order: number };
}

export const routes: RouteMeta[] = [
  {
    path: "/",
    title: "Home",
    description:
      "Fixed-price boiler installation in Sheffield. Six questions, three prices, fitted within the week by a Gas Safe engineer you can name.",
    changefreq: "weekly",
    priority: 1,
  },
  {
    path: "/quote",
    title: "Get my fixed price",
    description:
      "Answer six questions about your home and see three fitted prices inc. VAT — no survey visit, no salesman, no hidden extras. Takes two minutes.",
    changefreq: "monthly",
    priority: 0.95,
  },
  {
    path: "/services/new-boiler",
    title: "New boiler installation, fixed price",
    description:
      "Ideal, Vaillant and Worcester Bosch boilers supplied and fitted from £1,825 inc. VAT, with guarantees up to 12 years. Priced online in Sheffield.",
    changefreq: "monthly",
    priority: 0.9,
    nav: { label: "New boilers", order: 1 },
  },
  {
    path: "/services/boiler-service-repair",
    title: "Boiler service and repair",
    description:
      "£85 annual boiler service and same-day repairs across Sheffield, with a 24-hour breakdown line. Fixed diagnostic fee, parts quoted before we fit them.",
    changefreq: "monthly",
    priority: 0.9,
    nav: { label: "Service & repair", order: 2 },
  },
  {
    path: "/services/central-heating",
    title: "Central heating and radiators",
    description:
      "Power flushing, radiator replacement, smart controls and full system upgrades in Sheffield — priced per job, guaranteed for twelve months.",
    changefreq: "monthly",
    priority: 0.85,
    nav: { label: "Central heating", order: 3 },
  },
  {
    path: "/services/heat-pump-ready",
    title: "Heat-pump-ready heating",
    description:
      "Fit the boiler you need now, sized so the radiators and pipework already suit a heat pump later. A £0 written report with every installation.",
    changefreq: "monthly",
    priority: 0.85,
    nav: { label: "Heat-pump ready", order: 4 },
  },
  {
    path: "/reviews",
    title: "Reviews",
    description:
      "612 reviews averaging 4.9 from households in Nether Edge, Crookes, Hillsborough and across South Yorkshire. Filter them by the job we did.",
    changefreq: "weekly",
    priority: 0.7,
    nav: { label: "Reviews", order: 5 },
  },
  {
    path: "/services",
    title: "Every price, written down",
    description:
      "The full price list: installation, servicing, repairs, power flushing, landlord certificates and controls. One line, one number, no asterisk.",
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/about",
    title: "Our engineers",
    description:
      "Four Gas Safe engineers who have been fitting heating in Sheffield since 2011. Meet them, and read the price promise they all work to.",
    changefreq: "yearly",
    priority: 0.6,
  },
  {
    path: "/service-areas",
    title: "Areas we cover",
    description:
      "Sheffield, Rotherham, Chesterfield, Barnsley, Dronfield, Worksop, Doncaster and the Hope Valley — with the postcode districts we fit in, listed.",
    changefreq: "monthly",
    priority: 0.6,
  },
];

/** Routes shown in the primary nav, sorted. */
export const navRoutes = (): RouteMeta[] =>
  routes.filter((r): r is RouteMeta & { nav: NonNullable<RouteMeta["nav"]> } => Boolean(r.nav))
    .sort((a, b) => a.nav.order - b.nav.order);

export const routeFor = (path: string): RouteMeta => {
  const found = routes.find((r) => r.path === path);
  if (!found) throw new Error(`route not in manifest: ${path}`);
  return found;
};
