/**
 * The footer is the second half of the navy field: the mark centred, then the four facts as
 * orange discs — the same disc that carries every service icon on the site — then the link
 * columns and the licence lines.
 *
 * Keep on any restyle: <footer> landmark, nav with aria-label, a real <address>, hours,
 * tel/mailto links, the credentials line, and the "Website by" attribution the owner uses
 * when the demo is sent to a lead.
 *
 * Orange on this ground must be `accent-on-dark` — `--color-accent` measures 2.59:1 here.
 */
import type { ReactElement } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "@/content/site";
import { summariseHours, telHref } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { WordmarkDark } from "@/components/brand/Wordmark";

const COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Boilers",
    links: [
      { label: "Get my fixed price", to: "/quote" },
      { label: "New boiler installation", to: "/services/new-boiler" },
      { label: "Every price, written down", to: "/services" },
    ],
  },
  {
    title: "Heating",
    links: [
      { label: "Boiler service & repair", to: "/services/boiler-service-repair" },
      { label: "Central heating & radiators", to: "/services/central-heating" },
      { label: "Heat-pump ready", to: "/services/heat-pump-ready" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our engineers", to: "/about" },
      { label: "Reviews", to: "/reviews" },
      { label: "Areas we cover", to: "/service-areas" },
    ],
  },
];

function Disc({ children }: { children: ReactElement }): ReactElement {
  return (
    <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-pill bg-accent-bright text-accent-ink">
      {children}
    </span>
  );
}

export function Footer(): ReactElement {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark mt-auto bg-dark text-dark-ink-2">
      <Container className="py-16 text-center sm:py-20">
        <Link to="/" className="inline-block" aria-label={`${site.name} — home`}>
          <WordmarkDark />
        </Link>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed">
          Gas Safe registered installers fitting boilers and heating across Sheffield since 2011. Every
          price on this site is the price on the invoice.
        </p>

        <ul className="mt-12 grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
          <li className="flex flex-col items-center gap-3">
            <Disc>
              <Phone className="size-5" strokeWidth={1.5} />
            </Disc>
            <p className="font-display text-base font-semibold text-dark-ink">Phone</p>
            <p className="text-sm">
              <a href={telHref(site.phone.e164)} className="hover:text-accent-on-dark">
                {site.phone.display}
              </a>
              {site.emergency24h && (
                <>
                  <br />
                  <span className="text-accent-on-dark">24-hour breakdown line</span>
                </>
              )}
            </p>
          </li>
          <li className="flex flex-col items-center gap-3">
            <Disc>
              <MapPin className="size-5" strokeWidth={1.5} />
            </Disc>
            <p className="font-display text-base font-semibold text-dark-ink">Our workshop</p>
            <address className="text-sm not-italic leading-relaxed">
              {site.address.street}
              <br />
              {site.address.city} {site.address.postcode}
            </address>
          </li>
          <li className="flex flex-col items-center gap-3">
            <Disc>
              <Mail className="size-5" strokeWidth={1.5} />
            </Disc>
            <p className="font-display text-base font-semibold text-dark-ink">Email</p>
            <p className="text-sm">
              <a href={`mailto:${site.email}`} className="hover:text-accent-on-dark">
                {site.email}
              </a>
            </p>
          </li>
          <li className="flex flex-col items-center gap-3">
            <Disc>
              <Clock className="size-5" strokeWidth={1.5} />
            </Disc>
            <p className="font-display text-base font-semibold text-dark-ink">Working hours</p>
            <p className="text-sm leading-relaxed">{summariseHours(site.hours)}</p>
          </li>
        </ul>
      </Container>

      <div className="border-t border-dark-line">
        <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-display text-eyebrow font-semibold uppercase tracking-[0.18em] text-accent-on-dark">
                {col.title}
              </p>
              <ul className="mt-5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="inline-flex min-h-8 items-center text-sm text-dark-ink hover:text-accent-on-dark">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <p className="font-display text-eyebrow font-semibold uppercase tracking-[0.18em] text-accent-on-dark">
              Credentials
            </p>
            <ul className="mt-5 space-y-2 text-xs leading-relaxed">
              {site.credentials.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </Container>
      </div>

      <div className="border-t border-dark-line">
        <Container className="flex flex-col gap-2 py-6 pb-28 text-xs sm:flex-row sm:items-center sm:justify-between md:pb-6">
          <p>
            © {year} {site.legalName}. Registered in England. VAT registered.
          </p>
          <p>Demo website — sample content, see docs/content-to-supply.md. Website by Arekos.</p>
        </Container>
      </div>
    </footer>
  );
}
