/**
 * Dates and numbers are formatted at build time with Intl, so the Persian
 * pages get the Persian calendar and digits from the locale alone.
 */

/** Noon UTC, so no timezone can move a date to the day before. */
const at = (ymd: string) => new Date(`${ymd.length === 7 ? `${ymd}-01` : ymd.slice(0, 10)}T12:00:00Z`);

export const day = (locale: string, ymd: string) =>
  new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(at(ymd));

export const dayShort = (locale: string, ymd: string) =>
  new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: "UTC" }).format(at(ymd));

export const month = (locale: string, ym: string) =>
  new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(at(ym));

export const monthName = (locale: string, ym: string) =>
  new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" }).format(at(ym));

export const monthLong = (locale: string, ym: string) =>
  new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" }).format(at(ym));

export const yearOf = (locale: string, ymd: string) =>
  new Intl.DateTimeFormat(locale, { year: "numeric", timeZone: "UTC" }).format(at(ymd));

/** Grouped number: 27,627 / ۲۷٬۶۲۷. */
export const num = (locale: string, n: number) => new Intl.NumberFormat(locale).format(n);
/** Ungrouped, for years and chapter numbers. */
export const plain = (locale: string, n: number, pad = 0) =>
  new Intl.NumberFormat(locale, { useGrouping: false, minimumIntegerDigits: pad || 1 }).format(n);

/** Whole months between two YYYY-MM values, inclusive of the start month. */
export function monthsBetween(from: string, to: string): number {
  const [fy, fm] = from.split("-").map(Number) as [number, number];
  const [ty, tm] = to.split("-").map(Number) as [number, number];
  return (ty - fy) * 12 + (tm - fm);
}

/** Today at build time as YYYY-MM-DD (UTC). */
export const today = () => new Date().toISOString().slice(0, 10);
