import { describe, expect, it } from "vitest";
import { formatMoney, formatMoneyRange, isOpenNow, summariseHours, telHref } from "./format";

const nbsp = " ";

describe("formatMoney", () => {
  it("formats USD / GBP / AED / AUD from minor units", () => {
    expect(formatMoney(129900, "USD", "en-US")).toBe("$1,299.00");
    expect(formatMoney(4950, "GBP", "en-GB")).toBe("£49.50");
    expect(formatMoney(25000, "AUD", "en-AU")).toBe("$250.00");
    // AED in en-AE separates code and amount with a non-breaking space
    expect(formatMoney(150000, "AED", "en-AE").replace(nbsp, " ")).toMatch(/AED 1,500\.00/);
  });
  it("compact drops zero cents", () => {
    expect(formatMoney(120000, "USD", "en-US", { compact: true })).toBe("$1,200");
    expect(formatMoney(120050, "USD", "en-US", { compact: true })).toBe("$1,200.50");
  });
  it("refuses floats", () => {
    expect(() => formatMoney(12.5, "USD", "en-US")).toThrow(/integer/);
  });
  it("ranges", () => {
    expect(formatMoneyRange(120000, 180000, "USD", "en-US")).toBe("$1,200 – $1,800");
  });
});

describe("telHref", () => {
  it("keeps + and digits only", () => {
    expect(telHref("+1 520-327-6311")).toBe("tel:+15203276311");
    expect(telHref("(555) 010-0100")).toBe("tel:5550100100");
    expect(telHref("+44 (0)20 7946 0000")).toBe("tel:+4402079460000");
  });
});

const HOURS = [
  { day: "Mon", open: "08:00", close: "18:00" },
  { day: "Tue", open: "08:00", close: "18:00" },
  { day: "Wed", open: "08:00", close: "18:00" },
  { day: "Thu", open: "08:00", close: "18:00" },
  { day: "Fri", open: "08:00", close: "18:00" },
  { day: "Sat", open: "09:00", close: "13:00" },
  { day: "Sun", open: null, close: null },
];

describe("isOpenNow", () => {
  it("uses the business timezone, not the visitor clock", () => {
    // 2026-08-19 is a Wednesday. 15:00 UTC = 08:00 in Phoenix (UTC-7, no DST) → open.
    expect(isOpenNow(HOURS, "America/Phoenix", new Date("2026-08-19T15:00:00Z"))).toBe(true);
    // 14:59 UTC = 07:59 Phoenix → closed
    expect(isOpenNow(HOURS, "America/Phoenix", new Date("2026-08-19T14:59:00Z"))).toBe(false);
    // Sunday closed everywhere
    expect(isOpenNow(HOURS, "Europe/London", new Date("2026-08-23T12:00:00Z"))).toBe(false);
    // Saturday 12:59 London (BST = UTC+1 → 11:59Z) open; 13:00 closed
    expect(isOpenNow(HOURS, "Europe/London", new Date("2026-08-22T11:59:00Z"))).toBe(true);
    expect(isOpenNow(HOURS, "Europe/London", new Date("2026-08-22T12:00:00Z"))).toBe(false);
  });
});

describe("summariseHours", () => {
  it("groups consecutive identical days", () => {
    expect(summariseHours(HOURS)).toBe("Mon–Fri 08:00–18:00 · Sat 09:00–13:00 · Sun closed");
  });
});
