/**
 * Dates and numbers are formatted at build time with Intl, so the Persian page
 * gets the Persian calendar and Persian digits from the locale alone.
 */
import type { Copy } from "../copy/types";

/** Noon UTC, so no timezone can move a date to the day before. */
const at = (ymd: string) => new Date(`${ymd.length === 7 ? `${ymd}-01` : ymd.slice(0, 10)}T12:00:00Z`);

export const day = (c: Copy, ymd: string) =>
  new Intl.DateTimeFormat(c.locale, { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(at(ymd));

export const month = (c: Copy, ym: string) =>
  new Intl.DateTimeFormat(c.locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(at(ym));

export const num = (c: Copy, n: number) => new Intl.NumberFormat(c.locale, { useGrouping: false }).format(n);

export const year = (c: Copy, ymd: string) =>
  new Intl.DateTimeFormat(c.locale, { year: "numeric", timeZone: "UTC" }).format(at(ymd));
