/**
 * JSON-LD builders. Pure functions returning plain objects; <Meta jsonLd={[...]}> renders them.
 * Only the schema.org types a local trade site actually needs.
 */
import type { Site } from "@/content/site";

export type LocalBusinessType =
  | "LocalBusiness"
  | "HVACBusiness"
  | "Plumber"
  | "Electrician"
  | "RoofingContractor"
  | "HomeAndConstructionBusiness"
  | "GeneralContractor"
  | "Florist"
  | "GardenStore"
  | "HousePainter"
  | "Locksmith"
  | "MovingCompany"
  | "ProfessionalService";

const DAY_NAMES: Record<string, string> = {
  Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday",
  Fri: "Friday", Sat: "Saturday", Sun: "Sunday",
};

export function openingHours(hours: Site["hours"]): object[] {
  return hours
    .filter((h) => h.open && h.close)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_NAMES[h.day] ?? h.day,
      opens: h.open,
      closes: h.close,
    }));
}

export function localBusiness(
  site: Site,
  opts: {
    type?: LocalBusinessType;
    /** Absolute or root-relative image path. */
    image?: string;
    priceRange?: string;
    /** Aggregate rating from the reviews the site shows (fictional but internally consistent). */
    rating?: { value: number; count: number };
    description?: string;
  } = {},
): object {
  const { type = "LocalBusiness", image, priceRange, rating, description } = opts;
  const abs = (p?: string) => (p ? (p.startsWith("http") ? p : `${site.url}${p}`) : undefined);
  const out: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${site.url}/#business`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    telephone: site.phone.e164,
    email: site.email,
    description: description ?? site.tagline,
    foundingDate: String(site.foundingYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    areaServed: site.serviceAreas.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: openingHours(site.hours),
  };
  if (site.geo && (site.geo.lat || site.geo.lng)) {
    out.geo = { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng };
  }
  if (image) out.image = abs(image);
  if (priceRange) out.priceRange = priceRange;
  const same = Object.values(site.social).filter(Boolean);
  if (same.length) out.sameAs = same;
  if (rating) {
    out.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: rating.value,
      reviewCount: rating.count,
      bestRating: 5,
      worstRating: 1,
    };
  }
  return out;
}

export function service(
  site: Site,
  opts: { name: string; description: string; path: string; type?: string; areaServed?: string[] },
): object {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.type ?? opts.name,
    name: opts.name,
    description: opts.description,
    url: `${site.url}${opts.path}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed: (opts.areaServed ?? site.serviceAreas).map((name) => ({ "@type": "City", name })),
  };
}

export function faqPage(items: { q: string; a: string }[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumb(site: Site, trail: { name: string; path: string }[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.path}`,
    })),
  };
}

export function product(
  site: Site,
  opts: { name: string; description: string; path: string; image?: string; priceMinor: number; currency: string; inStock?: boolean },
): object {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: opts.name,
    description: opts.description,
    url: `${site.url}${opts.path}`,
    image: opts.image ? (opts.image.startsWith("http") ? opts.image : `${site.url}${opts.image}`) : undefined,
    offers: {
      "@type": "Offer",
      price: (opts.priceMinor / 100).toFixed(2),
      priceCurrency: opts.currency,
      availability: opts.inStock === false ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      url: `${site.url}${opts.path}`,
    },
  };
}
