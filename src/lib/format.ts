/**
 * Locale-aware formatting. Money is always in integer minor units (cents/pence/fils)
 * so no component ever does float arithmetic on a price.
 */

import { site } from "@/content/site";

export type Currency = "USD" | "GBP" | "AED" | "AUD";
export type Locale = "en-US" | "en-GB" | "en-AE" | "en-AU";

const MINOR_DIGITS: Record<Currency, number> = { USD: 2, GBP: 2, AED: 2, AUD: 2 };

export function formatMoney(
  minor: number,
  currency: Currency,
  locale: Locale,
  opts: { compact?: boolean } = {},
): string {
  if (!Number.isInteger(minor)) throw new Error(`formatMoney expects integer minor units, got ${minor}`);
  const digits = MINOR_DIGITS[currency];
  const amount = minor / 10 ** digits;
  const whole = opts.compact && Number.isInteger(amount);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: whole ? 0 : digits,
    maximumFractionDigits: digits,
  }).format(amount);
}

/** "$1,200 – $1,800" style range for estimate copy. */
export function formatMoneyRange(
  lowMinor: number,
  highMinor: number,
  currency: Currency,
  locale: Locale,
): string {
  const a = formatMoney(lowMinor, currency, locale, { compact: true });
  const b = formatMoney(highMinor, currency, locale, { compact: true });
  return `${a} – ${b}`;
}

/** Strips everything but digits and a leading + for a tel: link. */
export function telHref(e164OrDisplay: string): string {
  const cleaned = e164OrDisplay.replace(/[^\d+]/g, "");
  return `tel:${cleaned.startsWith("+") ? "+" + cleaned.slice(1).replace(/\+/g, "") : cleaned}`;
}

/** Whether a business is open now, given hours and an IANA timezone. */
export function isOpenNow(
  hours: { day: string; open: string | null; close: string | null }[],
  timeZone: string,
  now: Date = new Date(),
): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = get("weekday");
  const hhmm = `${get("hour")}:${get("minute")}`;
  const today = hours.find((h) => h.day === day);
  if (!today?.open || !today.close) return false;
  return hhmm >= today.open && hhmm < today.close;
}

/** "Mon–Fri 08:00–18:00 · Sat 09:00–13:00 · Sun closed" */
export function summariseHours(hours: { day: string; open: string | null; close: string | null }[]): string {
  const groups: { from: string; to: string; label: string }[] = [];
  for (const h of hours) {
    const label = h.open && h.close ? `${h.open}–${h.close}` : "closed";
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.to = h.day;
    else groups.push({ from: h.day, to: h.day, label });
  }
  return groups.map((g) => `${g.from === g.to ? g.from : `${g.from}–${g.to}`} ${g.label}`).join(" · ");
}

/**
 * Money in the site's own locale and currency, from integer minor units. The only formatter a
 * component should ever call — it cannot be given the wrong currency by accident.
 */
export const money = (minor: number, opts: { compact?: boolean } = {}): string =>
  formatMoney(minor, site.currency, site.locale, { compact: opts.compact ?? true });

/** "July 2026" — reviews are dated by month; a day would imply a precision we do not have. */
export const monthYear = (iso: string): string =>
  new Intl.DateTimeFormat(site.locale, { month: "long", year: "numeric" }).format(new Date(iso));
