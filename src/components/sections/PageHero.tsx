/**
 * The inner-page banner: photograph, flat navy wash, h1 centred, breadcrumb underneath. Every
 * route except Home and /quote opens with one, which is what makes the site feel like a set of
 * pages rather than a long scroll with a menu.
 *
 * The wash is flat at 88% rather than a gradient — centred type has to clear 4.5:1 across the
 * whole plate, not just one side of it.
 */
import type { ReactElement } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export interface Crumb {
  label: string;
  to?: string;
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  lead,
  image,
  imageAlt,
  crumbs = [],
}: {
  eyebrow?: string;
  title: string;
  /** Rendered after `title`, in orange. */
  highlight?: string;
  lead?: string;
  image: string;
  imageAlt: string;
  crumbs?: Crumb[];
}): ReactElement {
  return (
    <section className="relative isolate overflow-hidden bg-dark" aria-labelledby="page-title">
      <img
        src={image}
        alt=""
        width={1600}
        height={900}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-dark/88" />
      <p className="sr-only">{imageAlt}</p>

      <Container className="on-dark py-16 text-center sm:py-24">
        {eyebrow && (
          <Eyebrow onDark align="center" className="mb-6">
            {eyebrow}
          </Eyebrow>
        )}
        <h1 id="page-title" className="mx-auto max-w-4xl text-h1 text-dark-ink">
          {title} {highlight && <span className="text-accent-on-dark">{highlight}</span>}
        </h1>
        {lead && <p className="mx-auto mt-6 max-w-2xl text-lead text-dark-ink-2">{lead}</p>}

        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mt-8">
            <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm">
              <li className="flex items-center gap-2">
                <Link to="/" className="text-dark-ink-2 hover:text-accent-on-dark">
                  Home
                </Link>
                <ChevronRight aria-hidden className="size-3.5 text-accent-on-dark" />
              </li>
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.to ? (
                    <Link to={c.to} className="text-dark-ink-2 hover:text-accent-on-dark">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-dark-ink">
                      {c.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight aria-hidden className="size-3.5 text-accent-on-dark" />}
                </li>
              ))}
            </ol>
          </nav>
        )}
      </Container>
    </section>
  );
}
