/**
 * The article archive (src/data/articles.json, written by the Medium sync)
 * shaped for the pages: a slug from the Medium URL, the AI Engineering series
 * chapter, and a cover from either the sync's /covers/ or the committed
 * archive in /media/covers/.
 */
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import archive from "../data/articles.json";

/** The AI Engineering series started on this date, one chapter a week. */
export const SERIES_START = "2026-10-17";
export const SERIES_LENGTH = 10;

export type Article = {
  id: string;
  slug: string;
  title: string;
  /** "Stop Treating LLMs as Black Boxes" for "Stop Treating LLMs as Black Boxes: How Outputs Work". */
  main: string;
  sub: string | null;
  href: string;
  date: string;
  minutes: number;
  dek: string;
  cover: { src: string; thumb: string } | null;
  /** 1-based chapter in the series, or null for earlier articles. */
  chapter: number | null;
  /** 1-based position in the whole archive, oldest first. */
  number: number;
};

const onDisk = (p: string) => existsSync(resolve(process.cwd(), "public", p.replace(/^\//, "")));

function coverOf(id: string, image: string | null, thumb: string | null): Article["cover"] {
  if (image && thumb && onDisk(image) && onDisk(thumb)) return { src: image, thumb };
  const src = `/media/covers/${id}-800.webp`;
  const t = `/media/covers/${id}-400.webp`;
  return onDisk(src) && onDisk(t) ? { src, thumb: t } : null;
}

const slugOf = (href: string, id: string) => {
  const last = new URL(href).pathname.split("/").filter(Boolean).pop() ?? id;
  return last.replace(new RegExp(`-${id}$`), "") || id;
};

const oldestFirst = [...archive.items].sort((a, b) => a.date.localeCompare(b.date));
const series = oldestFirst.filter((a) => a.date >= SERIES_START);

export const ARTICLES: Article[] = oldestFirst
  .map((a, i) => {
    const colon = a.title.indexOf(": ");
    const ch = series.indexOf(a);
    return {
      id: a.id,
      slug: slugOf(a.href, a.id),
      title: a.title,
      main: colon > 0 ? a.title.slice(0, colon) : a.title,
      sub: colon > 0 ? a.title.slice(colon + 2) : null,
      href: a.href,
      date: a.date,
      minutes: a.minutes,
      dek: a.dek,
      cover: coverOf(a.id, a.image, a.thumb),
      chapter: ch >= 0 && ch < SERIES_LENGTH ? ch + 1 : null,
      number: i + 1,
    };
  })
  .reverse();

export const SERIES = ARTICLES.filter((a) => a.chapter !== null);
export const EARLIER = ARTICLES.filter((a) => a.chapter === null);
export const LATEST = ARTICLES[0]!;
export const TOTAL_MINUTES = ARTICLES.reduce((n, a) => n + a.minutes, 0);
export const SYNCED_AT: string = archive.fetchedAt;
export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);
