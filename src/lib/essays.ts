/**
 * The archive stores titles as published. The page splits them itself:
 * "Stop Treating LLMs as Black Boxes: How Outputs Work" becomes a row that
 * hangs off the stem word, with "Treating LLMs as Black Boxes" as the main
 * title and "How Outputs Work" as the subtitle.
 */
import archive from "../data/articles.json";
import glosses from "../data/glosses.fa.json";

export const MAX_ROWS = 30;
/** Rows 2 to 6 carry a dek; everything after is one line. */
export const TIER_2_END = 6;

export type Essay = {
  id: string;
  title: string;
  href: string;
  date: string;
  minutes: number;
  dek: string;
  image: string | null;
  thumb: string | null;
  /** True when the title starts with "Stop" and the row hangs off the stem. */
  stem: boolean;
  /** The title without "Stop ", or the whole title when there is no stem. */
  display: string;
  main: string;
  sub: string | null;
  /** The Persian sentence that follows «دیگر», when one has been written. */
  gloss: string | null;
};

const GLOSSES: Record<string, string> = glosses;

export function split(title: string): Pick<Essay, "stem" | "display" | "main" | "sub"> {
  const m = title.match(/^Stop\s+(.+)$/);
  const display = m?.[1] ?? title;
  const i = display.indexOf(": ");
  return {
    stem: Boolean(m),
    display,
    main: i > 0 ? display.slice(0, i) : display,
    sub: i > 0 ? display.slice(i + 2) : null,
  };
}

export const ESSAYS: Essay[] = [...archive.items]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((a) => ({ ...a, ...split(a.title), gloss: GLOSSES[a.id]?.trim() || null }));

export const SHOWN = ESSAYS.slice(0, MAX_ROWS);
export const SYNCED_AT: string = archive.fetchedAt;
