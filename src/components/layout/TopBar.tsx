/**
 * The navy utility bar above the header: the three facts a person checks before they trust a
 * heating firm — where it is, when it answers, and what it costs to find out — then one orange
 * block flush to the right edge.
 *
 * Desktop only. On a phone the same facts are one tap away in the sticky call bar and the
 * footer, and a 13px strip of contact details above the logo is wasted thumb-space.
 */
import type { ReactElement } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { summariseHours, telHref } from "@/lib/format";

export function TopBar(): ReactElement {
  return (
    <div className="on-dark hidden bg-dark text-dark-ink-2 lg:block">
      <div className="mx-auto flex w-full max-w-[1440px] items-stretch justify-between gap-8 pl-6 sm:pl-8 lg:pl-12">
        <ul className="flex flex-wrap items-center gap-x-7 gap-y-1 py-3 text-[0.8125rem]">
          <li>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 py-1 transition-colors hover:text-dark-ink"
            >
              <Mail aria-hidden className="size-3.5 text-accent-on-dark" />
              {site.email}
            </a>
          </li>
          <li className="flex items-center gap-2">
            <MapPin aria-hidden className="size-3.5 text-accent-on-dark" />
            {site.address.street}, {site.address.city} {site.address.postcode}
          </li>
          <li>
            <a
              href={telHref(site.phone.e164)}
              className="inline-flex items-center gap-2 py-1 font-semibold text-dark-ink transition-colors hover:text-accent-on-dark"
            >
              <Phone aria-hidden className="size-3.5 text-accent-on-dark" />
              {site.phone.display}
            </a>
          </li>
        </ul>

        <div className="flex items-stretch gap-8">
          <p className="hidden items-center gap-2 py-3 text-[0.8125rem] xl:flex">
            <Clock aria-hidden className="size-3.5 text-accent-on-dark" />
            {summariseHours(site.hours)}
          </p>
          <Link
            to="/quote"
            className="inline-flex items-center gap-2.5 bg-accent px-7 font-display text-[0.8125rem] font-semibold tracking-[0.02em] text-accent-ink transition-colors hover:bg-accent-hover"
          >
            Get my fixed price
            <ArrowRight aria-hidden className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
