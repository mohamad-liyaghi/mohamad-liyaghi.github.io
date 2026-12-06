/**
 * npm run sync:medium
 *
 * Merges the Medium feed into src/data/articles.json, the committed archive the
 * site is built from. The build itself never touches the network.
 *
 * Rules, in the order they matter:
 * - Merge, never replace. The feed only ever holds the ten newest posts, so an
 *   entry that drops out of it stays in the archive untouched. Nothing is
 *   deleted from the list, ever.
 * - Validate before writing. If the fetch fails, the feed parses to nothing, or
 *   any item is malformed, the files are left alone and the script exits 0
 *   with a warning. A bad Monday never ships a shorter list.
 * - Every article gets its real cover, exactly as published, self-hosted as
 *   public/covers/<id>-{400,800,1600}.webp (cards, the home preview, the
 *   article page at 2x). The image comes from the feed; an article that has
 *   left the feed keeps the files it has, or, if it never had any, gets the
 *   og:image of its Medium page when that page answers. An article with no
 *   cover anywhere points at null and the site draws a type-only cover.
 * - Idempotent and deterministic: a run that finds nothing new writes nothing,
 *   so a scheduled job can commit only when `git status` shows a change.
 *
 * MEDIUM_FEED=<file or URL> reads another feed (a saved copy, for a dry run).
 * `npm run articles` runs this and then scripts/refresh-cv.ts, which copies
 * the newest posts from the archive into both résumés.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { FEED_URL, readFeed, UA } from "./medium-feed.ts";

const COVER_WIDTHS = [400, 800, 1600] as const;

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ARCHIVE = join(root, "src/data/articles.json");
const COVERS = join(root, "public/covers");

export type Article = {
  /** Trailing hex id of the Medium URL: the merge key, and the key of glosses.fa.json. */
  id: string;
  title: string;
  href: string;
  /** YYYY-MM-DD */
  date: string;
  minutes: number;
  /** Medium's own subtitle, or "" when the post has none. */
  dek: string;
  image: string | null;
  thumb: string | null;
};

export type Archive = { fetchedAt: string; source: string; items: Article[] };

async function get(url: string, timeoutMs: number, accept: string): Promise<Response> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { "user-agent": UA, accept } });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    // Read the body inside the timeout too.
    const body = await res.arrayBuffer();
    return new Response(body, { status: res.status, headers: res.headers });
  } finally {
    clearTimeout(timer);
  }
}

const byDate = (a: Article, b: Article) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id);

/** Fixed key order, so the same data always serialises to the same bytes. */
const serialise = (archive: Archive) =>
  `${JSON.stringify(
    {
      fetchedAt: archive.fetchedAt,
      source: archive.source,
      items: archive.items.map(({ id, title, href, date, minutes, dek, image, thumb }) => ({
        id,
        title,
        href,
        date,
        minutes,
        dek,
        image,
        thumb,
      })),
    },
    null,
    2,
  )}\n`;

const coverFile = (id: string, w: number) => `${id}-${w}.webp`;

/**
 * The Medium image id in a post page's og:image, for an article that has
 * left the feed. Best effort: Medium often refuses scripted requests, and
 * then the article simply keeps the type-only cover.
 */
async function ogCover(href: string): Promise<string | null> {
  try {
    const html = await (await get(href, 10_000, "text/html")).text();
    const og = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/)?.[1] ?? html.match(/<meta[^>]+content="([^"]+)"[^>]+property="og:image"/)?.[1];
    // Only a post image (miro, resize:fit), never an avatar or Medium's own card.
    return og?.match(/^https:\/\/miro\.medium\.com\/v2\/resize:fit:\d+\/([0-9]\*[\w-]+\.(?:png|jpe?g|webp|gif))$/i)?.[1] ?? null;
  } catch {
    return null;
  }
}

async function sync(): Promise<void> {
  const prev = JSON.parse(readFileSync(ARCHIVE, "utf8")) as Archive;
  if (!Array.isArray(prev.items)) throw new Error("archive has no items array");

  const source = process.env.MEDIUM_FEED || FEED_URL;
  const xml = /^https?:\/\//.test(source)
    ? await (await get(source, 15_000, "application/rss+xml, application/xml;q=0.9, */*;q=0.8")).text()
    : readFileSync(source, "utf8");
  const { items: feed, problems } = readFeed(xml);
  if (problems.length > 0) throw new Error(`the feed failed validation: ${problems.join("; ")}`);
  if (feed.length === 0) throw new Error("the feed parsed to zero posts");

  // Merge: update by id or insert; anything not in the feed is kept as it is.
  const merged = new Map(prev.items.map((a) => [a.id, { ...a }]));
  for (const f of feed) {
    const old = merged.get(f.id);
    merged.set(f.id, {
      id: f.id,
      title: f.title,
      href: f.href,
      date: f.date,
      minutes: f.minutes,
      dek: f.dek,
      image: old?.image ?? null,
      thumb: old?.thumb ?? null,
    });
  }
  const items = [...merged.values()].sort(byDate);
  if (items.length < prev.items.length) throw new Error("merge produced a shorter list"); // cannot happen; guard anyway

  // Covers: fetch what each article is missing, in memory first, so a failed
  // download leaves the disk exactly as it was.
  const covers = new Map(feed.map((f) => [f.id, f.cover]));
  const downloads = new Map<string, Buffer>();
  const keep = new Set<string>();
  for (const item of items) {
    const files = COVER_WIDTHS.map((w) => coverFile(item.id, w));
    const onDisk = files.every((f) => existsSync(join(COVERS, f)));
    const cover = onDisk ? null : covers.has(item.id) ? covers.get(item.id) : await ogCover(item.href);
    if (!onDisk && cover) {
      try {
        for (const w of COVER_WIDTHS) {
          const res = await get(`https://miro.medium.com/v2/resize:fit:${w}/format:webp/${cover}`, 15_000, "image/webp");
          downloads.set(coverFile(item.id, w), Buffer.from(await res.arrayBuffer()));
        }
      } catch (err) {
        console.warn(`sync-medium: no cover for ${item.id} (${(err as Error).message})`);
        for (const f of files) downloads.delete(f);
      }
    }
    const have = files.every((f) => downloads.has(f) || existsSync(join(COVERS, f)));
    if (have) files.forEach((f) => keep.add(f));
    item.thumb = have ? `/covers/${files[0]}` : null;
    item.image = have ? `/covers/${files[1]}` : null;
  }

  const stale = existsSync(COVERS) ? readdirSync(COVERS).filter((f) => f.endsWith(".webp") && !keep.has(f)) : [];
  const changed = JSON.stringify(items) !== JSON.stringify(prev.items) || downloads.size > 0 || stale.length > 0;
  if (!changed) {
    console.log(`sync-medium: ${items.length} essays, nothing new`);
    return;
  }

  mkdirSync(COVERS, { recursive: true });
  for (const [file, bytes] of downloads) writeFileSync(join(COVERS, file), bytes);
  for (const file of stale) unlinkSync(join(COVERS, file));
  const next: Archive = { fetchedAt: new Date().toISOString(), source: FEED_URL, items };
  writeFileSync(`${ARCHIVE}.tmp`, serialise(next));
  renameSync(`${ARCHIVE}.tmp`, ARCHIVE);

  const added = items.length - prev.items.length;
  console.log(
    `sync-medium: ${items.length} essays (${added} new), newest ${items[0]?.date}; ` +
      `${downloads.size} cover files written, ${stale.length} removed`,
  );
}

sync().catch((err: unknown) => {
  // Never fail the caller over this: the committed archive is still good.
  console.warn(`sync-medium: left the archive alone (${(err as Error).message})`);
  process.exitCode = 0;
});
