/**
 * What every component needs to know about the page it is rendering: the
 * language, its copy, the route and the build. Pages are rendered once at
 * build time, so this is plain React context, never state.
 */
import { createContext, useContext } from "react";
import type { Copy } from "../copy";
import { LANG_META, type Lang, type LangMeta } from "../i18n";
import { day, num, plain } from "../lib/format";
import { pathOf, type Route } from "../routes";

export type Build = { sha: string; year: string };

export type PageCtx = {
  lang: Lang;
  c: Copy;
  m: LangMeta;
  route: Route;
  build: Build;
  /** Path of a route in this page's language. */
  to: (r: Route) => string;
  /** Grouped number in this language's digits. */
  n: (x: number) => string;
  /** Ungrouped number (years, chapters), optionally zero-padded. */
  p: (x: number, pad?: number) => string;
  /** Medium-length date. */
  d: (ymd: string) => string;
};

export function makeCtx(lang: Lang, c: Copy, route: Route, build: Build): PageCtx {
  const m = LANG_META[lang];
  return {
    lang,
    c,
    m,
    route,
    build,
    to: (r) => pathOf(lang, r),
    n: (x) => num(m.locale, x),
    p: (x, pad) => plain(m.locale, x, pad),
    d: (ymd) => day(m.locale, ymd),
  };
}

const Ctx = createContext<PageCtx | null>(null);
export const PageProvider = Ctx.Provider;
export function usePage(): PageCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePage outside PageProvider");
  return v;
}
