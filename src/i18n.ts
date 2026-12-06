/**
 * The eight languages the site is published in. Everything here is about the
 * language itself (script direction, locale tags, its own name), not copy:
 * the words a visitor reads live in src/copy/<lang>.ts.
 */
export const LANGS = ["en", "fa", "ar", "tr", "de", "fr", "es", "ru"] as const;
export type Lang = (typeof LANGS)[number];

export type LangMeta = {
  /** The language's name in its own language, for the dropdown. */
  native: string;
  dir: "ltr" | "rtl";
  /** BCP 47 tag for Intl: picks calendar and digits (fa-IR gets the Persian calendar and digits; Arabic is pinned to Western digits so every browser agrees). */
  locale: string;
  ogLocale: string;
  /** Which font subset the page preloads. */
  script: "latin" | "arabic" | "cyrillic";
};

export const LANG_META: Record<Lang, LangMeta> = {
  en: { native: "English", dir: "ltr", locale: "en-US", ogLocale: "en_US", script: "latin" },
  fa: { native: "فارسی", dir: "rtl", locale: "fa-IR", ogLocale: "fa_IR", script: "arabic" },
  ar: { native: "العربية", dir: "rtl", locale: "ar-u-nu-latn", ogLocale: "ar_AR", script: "arabic" },
  tr: { native: "Türkçe", dir: "ltr", locale: "tr-TR", ogLocale: "tr_TR", script: "latin" },
  de: { native: "Deutsch", dir: "ltr", locale: "de-DE", ogLocale: "de_DE", script: "latin" },
  fr: { native: "Français", dir: "ltr", locale: "fr-FR", ogLocale: "fr_FR", script: "latin" },
  es: { native: "Español", dir: "ltr", locale: "es-ES", ogLocale: "es_ES", script: "latin" },
  ru: { native: "Русский", dir: "ltr", locale: "ru-RU", ogLocale: "ru_RU", script: "cyrillic" },
};

export const isLang = (s: string): s is Lang => (LANGS as readonly string[]).includes(s);
