import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { breadcrumb, faqPage, localBusiness, openingHours, service } from "./schema";

describe("schema builders", () => {
  it("localBusiness carries the essentials and skips closed days", () => {
    const ld = localBusiness(site, { type: "HVACBusiness", image: "/og.jpg", rating: { value: 4.9, count: 212 } }) as Record<string, unknown>;
    expect(ld["@context"]).toBe("https://schema.org");
    expect(ld["@type"]).toBe("HVACBusiness");
    expect(ld.image).toBe(`${site.url}/og.jpg`);
    expect(ld.telephone).toBe(site.phone.e164);
    const hours = ld.openingHoursSpecification as object[];
    expect(hours).toHaveLength(6); // Sunday closed → omitted
    expect(ld.aggregateRating).toMatchObject({ ratingValue: 4.9, reviewCount: 212 });
    // valid JSON round trip
    expect(JSON.parse(JSON.stringify(ld))).toEqual(ld);
  });

  it("openingHours maps day codes to schema names", () => {
    const [mon] = openingHours(site.hours) as { dayOfWeek: string }[];
    expect(mon?.dayOfWeek).toBe("Monday");
  });

  it("service links back to the business @id", () => {
    const ld = service(site, { name: "AC repair", description: "d", path: "/services/ac-repair" }) as Record<string, unknown>;
    expect(ld.provider).toEqual({ "@id": `${site.url}/#business` });
    expect(ld.url).toBe(`${site.url}/services/ac-repair`);
  });

  it("faq and breadcrumb are well-formed", () => {
    const faq = faqPage([{ q: "Q?", a: "A." }]) as { mainEntity: unknown[] };
    expect(faq.mainEntity).toHaveLength(1);
    const bc = breadcrumb(site, [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]) as {
      itemListElement: { position: number; item: string }[];
    };
    expect(bc.itemListElement[1]).toMatchObject({ position: 2, item: `${site.url}/services` });
  });
});
