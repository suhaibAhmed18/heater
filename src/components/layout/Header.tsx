/**
 * Two rows: a navy utility bar that scrolls away, and a white bar that sticks.
 *
 * The white bar is deliberately tall (80px) and sits on a hairline — the design gets its
 * composure from horizontal rules and square edges, so a shrinking, blurred, floating header
 * would fight everything below it. Only the white row is `sticky`, so the contact strip is
 * present at the top of the page and gone the moment you start reading.
 *
 * a11y rules that survive any restyle:
 *  - <header> landmark with <nav aria-label="Primary">
 *  - the mobile menu is a real disclosure (button aria-expanded/aria-controls), closes on
 *    Escape and on route change, and its first item receives focus when opened
 *  - the phone number is a tel: link with a ≥ 44px hit area
 *  - current page is marked with aria-current="page" (NavLink does this)
 *
 * The CTA is suppressed on /quote: on the page that IS the call to action, a second one in
 * the header only competes with the question on the screen.
 */
import { useEffect, useRef, useState, type ReactElement } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { site } from "@/content/site";
import { navRoutes } from "@/routes/manifest";
import { telHref } from "@/lib/format";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { WordmarkLight } from "@/components/brand/Wordmark";
import { TopBar } from "./TopBar";

export function Header(): ReactElement {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const firstLink = useRef<HTMLAnchorElement>(null);
  const items = navRoutes();
  const onQuote = pathname === "/quote";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header>
      <TopBar />

      <div className="sticky top-0 z-40 border-b border-line bg-bg">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-6 sm:px-8 lg:px-12">
          <Link to="/" className="py-4 lg:py-5" aria-label={`${site.name} — home`}>
            <WordmarkLight />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center">
              {items.map((r) => (
                <li key={r.path}>
                  <NavLink
                    to={r.path}
                    className={({ isActive }) =>
                      cn(
                        "relative inline-flex min-h-20 items-center px-4 font-display text-[0.9375rem] font-semibold tracking-[0.01em] text-ink transition-colors hover:text-accent",
                        "after:absolute after:inset-x-4 after:bottom-6 after:h-0.5 after:bg-accent-bright after:opacity-0 after:transition-opacity",
                        isActive && "text-accent after:opacity-100",
                      )
                    }
                  >
                    {r.nav?.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={telHref(site.phone.e164)}
              className="group inline-flex min-h-11 items-center gap-3 transition-colors"
            >
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-pill bg-accent-soft text-accent-bright transition-colors group-hover:bg-accent-bright group-hover:text-accent-ink"
              >
                <Phone className="size-4.5" strokeWidth={1.75} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  Call us today
                </span>
                <span className="font-display text-base font-bold text-ink group-hover:text-accent">
                  <span className="sr-only">Call </span>
                  {site.phone.display}
                </span>
              </span>
            </a>
            {!onQuote && (
              <ButtonLink to="/quote" size="md" className="hidden xl:inline-flex" trailing={<ArrowRight aria-hidden />}>
                Get my fixed price
              </ButtonLink>
            )}
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <a
              href={telHref(site.phone.e164)}
              className="grid size-11 place-items-center bg-accent text-accent-ink lg:hidden"
              aria-label={`Call ${site.name} on ${site.phone.display}`}
            >
              <Phone aria-hidden className="size-4.5" />
            </a>
            <button
              type="button"
              className="grid size-11 place-items-center border border-line-strong text-ink"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>
        </div>

        <div id="mobile-nav" hidden={!open} className="border-t border-line bg-bg xl:hidden">
          <nav aria-label="Primary mobile">
            <ul className="flex flex-col px-6 sm:px-8 lg:px-12">
              {items.map((r, i) => (
                <li key={r.path} className="border-b border-line">
                  <NavLink
                    ref={i === 0 ? firstLink : undefined}
                    to={r.path}
                    className={({ isActive }) =>
                      cn(
                        "flex min-h-14 items-center font-display text-lg font-semibold",
                        isActive ? "text-accent" : "text-ink",
                      )
                    }
                  >
                    {r.nav?.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 px-6 py-6 sm:px-8 lg:px-12">
              <ButtonLink to="/quote" size="lg" trailing={<ArrowRight aria-hidden />}>
                Get my fixed price
              </ButtonLink>
              <ButtonLink to="/services" variant="outline" size="lg">
                Every price, written down
              </ButtonLink>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
