/**
 * Reading the Medium feed: shared by scripts/sync-medium.ts (the archive the
 * site is built from) and scripts/refresh-cv.ts (the résumés). Pure functions,
 * no I/O. No XML library: the feed is small and regular.
 */

export const FEED_URL = "https://medium.com/feed/@el_mohamad";
export const PROFILE_PREFIX = "https://medium.com/@el_mohamad/";
// Medium answers 403 to obviously scripted clients.
export const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const WORDS_PER_MINUTE = 230;

export type FeedItem = {
  /** Trailing hex id of the post URL. */
  id: string;
  title: string;
  href: string;
  /** YYYY-MM-DD */
  date: string;
  minutes: number;
  /** Medium's own subtitle, or "" when the post has none. */
  dek: string;
  /** Medium image id of the cover, if the post has one. */
  cover: string | null;
};

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .trim();

const stripTags = (html: string) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m?.[1] ? decode(m[1]) : "";
};

/** Medium appends ?source=rss-… to every link. */
export function cleanLink(raw: string): string {
  try {
    const url = new URL(raw);
    url.search = "";
    url.hash = "";
    return url.toString();
  } catch {
    return raw.split("?")[0] ?? raw;
  }
}

/**
 * The subtitle Medium shows under a title: a leading h3/h4 or italic paragraph,
 * possibly after the cover figure. Never the first sentence of the body.
 */
function dekFrom(html: string): string {
  const lead = html.match(/^\s*(?:<figure>[\s\S]*?<\/figure>\s*)?<(?:p><em|h3|h4)>([\s\S]*?)<\/(?:em><\/p|h3|h4)>/);
  return lead?.[1] ? stripTags(lead[1]) : "";
}

/** Medium image id of the first real image (the feed also carries a tracking pixel). */
function coverFrom(html: string): string | null {
  for (const m of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    const id = (m[1] ?? "").match(/(?:cdn-images-1|miro)\.medium\.com\/(?:max\/\d+|v2\/[^/]+(?:\/[^/]+)?)\/([^/?#]+)$/)?.[1];
    if (id) return id;
  }
  return null;
}

/**
 * Every item in the feed, plus a note for each one that fails validation
 * (empty title, a link outside the author's profile, no post id, a bad date).
 */
export function readFeed(xml: string): { items: FeedItem[]; problems: string[] } {
  const items: FeedItem[] = [];
  const problems: string[] = [];
  [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].forEach((m, i) => {
    const item = m[1] ?? "";
    const title = tag(item, "title");
    const href = cleanLink(tag(item, "link"));
    const pub = new Date(tag(item, "pubDate"));
    const html = tag(item, "content:encoded");
    const id = href.match(/-([0-9a-f]{10,16})$/)?.[1] ?? "";
    if (!title) return void problems.push(`item ${i}: empty title`);
    if (!href.startsWith(PROFILE_PREFIX)) return void problems.push(`item ${i}: unexpected link ${href}`);
    if (!id) return void problems.push(`item ${i}: no post id in ${href}`);
    if (Number.isNaN(pub.getTime())) return void problems.push(`item ${i}: unparseable date`);
    const words = stripTags(html).split(" ").filter(Boolean).length;
    items.push({
      id,
      title,
      href,
      date: pub.toISOString().slice(0, 10),
      minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
      dek: dekFrom(html),
      cover: coverFrom(html),
    });
  });
  return { items, problems };
}

/** The valid items, newest first. Malformed items are dropped. */
export function parseFeed(xml: string): FeedItem[] {
  return readFeed(xml).items.sort((a, b) => b.date.localeCompare(a.date));
}
