/**
 * Rewrites the generated parts of both résumés: the four newest essays, the
 * GitHub stars/repositories line, and the site's host.
 *
 *   npm run cv:refresh                              # archive + GitHub over the network
 *   npm run cv:refresh -- --archive ./articles.json # another archive file
 *   npm run cv:refresh -- --repos ./repos.json      # a saved GitHub /repos answer
 *   npm run cv:refresh -- --check                   # exit 1 if any file would change
 *
 * The essays come from src/data/articles.json, the archive the site is built
 * from (scripts/sync-medium.ts keeps it current). Nothing here reads Medium,
 * so the site and both résumés always list the same posts. `npm run articles`
 * runs the sync and then this script.
 *
 * Files: cv/cv-en.tex, cv/cv-fa.tex, public/cv.html, public/cv-fa.html. In each
 * one only the text between marker lines is replaced:
 *
 *   % ARTICLES:START … % ARTICLES:END        (.tex)
 *   <!-- ARTICLES:START --> … <!-- ARTICLES:END -->   (.html)
 *   and the same pair named STATS.
 *
 * Rules, so a bad week never breaks the résumé:
 *   - a missing marker pair fails loudly and nothing is written;
 *   - if the archive cannot be read, or gives fewer than four usable posts,
 *     the ARTICLES blocks stay as they are (exit 0, with a warning); the same
 *     for STATS when the GitHub API fails;
 *   - output is deterministic: a second run with the same inputs changes nothing.
 *
 * Titles came from a feed and are untrusted: they end up compiled by TeX and
 * served as HTML. Links must match the author's own Medium path, titles are
 * normalised, and both are escaped for each target. After a PDF-affecting
 * change run ./cv/build.sh (it runs cv/check_pdf.py; see cv/README.md).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const POSTS = 4;
const MAX_TITLE = 72;
const GITHUB_USER = "mohamad-liyaghi";
const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner`;
const LINK_OK = /^https:\/\/medium\.com\/@el_mohamad\/[a-z0-9-]+$/;
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

const ARCHIVE = join(ROOT, "src/data/articles.json");

/**
 * Every host the site has used. Whichever is not the current one is replaced
 * with it in the four files, so a domain change is one config line
 * (site.config.json → origin).
 */
const KNOWN_HOSTS = ["mohamad-liyaghi.ir", "elmohamad.dev"];

type Post = { href: string; title: string; date: string };
type Stats = { stars: number; repos: number };
type Lang = "en" | "fa";
type Target = { path: string; lang: Lang; kind: "tex" | "html" };

const TARGETS: Target[] = [
  { path: "cv/cv-en.tex", lang: "en", kind: "tex" },
  { path: "cv/cv-fa.tex", lang: "fa", kind: "tex" },
  { path: "public/cv.html", lang: "en", kind: "html" },
  { path: "public/cv-fa.html", lang: "fa", kind: "html" },
];

const warn = (msg: string) => console.warn(`refresh-cv: ${msg}`);

// ------------------------------------------------------------------ inputs

function siteHost(): string {
  // The site's address lives in one place, site.config.json → origin, which
  // the site build reads too.
  const parsed = JSON.parse(readFileSync(join(ROOT, "site.config.json"), "utf8")) as { origin?: unknown };
  if (typeof parsed.origin !== "string") throw new Error("site.config.json has no origin");
  const host = new URL(parsed.origin).host;
  if (!KNOWN_HOSTS.includes(host)) throw new Error(`site host ${host} is not in KNOWN_HOSTS; add it there first`);
  return host;
}

async function read(source: string, accept: string): Promise<string> {
  if (!/^https?:\/\//.test(source)) return readFileSync(source, "utf8");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15_000);
  try {
    const headers: Record<string, string> = { "user-agent": UA, accept };
    if (source.startsWith("https://api.github.com/") && process.env.GITHUB_TOKEN) {
      headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch(source, { signal: ctrl.signal, headers });
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${source}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

/** Collapse whitespace; drop control characters, emoji, variation selectors and joiners. */
export function normaliseTitle(raw: string): string {
  let t = raw
    .replace(/ /g, " ")
    .replace(/[\p{Cc}\p{Cf}]/gu, (c) => (c === "\t" || c === "\n" ? " " : ""))
    .replace(/\p{Extended_Pictographic}/gu, "")
    .replace(/[︀-️]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (t.length > MAX_TITLE && t.includes(": ")) t = t.slice(0, t.indexOf(": ")).trim();
  return t;
}

type ArchiveItem = { id?: unknown; title?: unknown; href?: unknown; date?: unknown };

/** The newest four usable essays of the archive, in the site's order (date, then id). */
export function selectPosts(items: ArchiveItem[]): Post[] {
  const out: (Post & { id: string })[] = [];
  for (const a of items) {
    const { id, title: raw, href, date } = a;
    if (typeof id !== "string" || typeof raw !== "string" || typeof href !== "string" || typeof date !== "string") {
      warn(`skipped a malformed archive entry: ${JSON.stringify(a).slice(0, 120)}`);
      continue;
    }
    if (!LINK_OK.test(href)) {
      warn(`skipped a post with an unexpected link: ${href}`);
      continue;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T12:00:00Z`))) {
      warn(`skipped a post with a bad date: ${href}`);
      continue;
    }
    const title = normaliseTitle(raw);
    if (!title) continue;
    if (/[\u0600-\u06FF]/.test(title)) {
      // The English fonts have no Arabic glyphs, and a Persian title inside \lr{} would read backwards.
      warn(`skipped a post with an Arabic-script title: ${href}`);
      continue;
    }
    out.push({ id, href, title, date });
  }
  out.sort((x, y) => y.date.localeCompare(x.date) || x.id.localeCompare(y.id));
  return out.slice(0, POSTS).map(({ href, title, date }) => ({ href, title, date }));
}

function loadPosts(path: string): Post[] | null {
  try {
    const archive = JSON.parse(readFileSync(path, "utf8")) as { items?: unknown };
    if (!Array.isArray(archive.items)) throw new Error("the archive has no items list");
    const posts = selectPosts(archive.items as ArchiveItem[]);
    if (posts.length < POSTS) throw new Error(`only ${posts.length} usable posts`);
    return posts;
  } catch (err) {
    warn(`articles left as they are (${(err as Error).message})`);
    return null;
  }
}

async function loadStats(source: string): Promise<Stats | null> {
  try {
    const repos = JSON.parse(await read(source, "application/vnd.github+json")) as unknown;
    if (!Array.isArray(repos)) throw new Error("GitHub answer is not a list");
    if (source === REPOS_URL && repos.length >= 100) throw new Error("100 or more repositories: add paging");
    const own = repos.filter((r: { fork?: boolean }) => r.fork === false);
    if (own.length === 0) throw new Error("no repositories");
    const stars = own.reduce((n: number, r: { stargazers_count?: number }) => n + (r.stargazers_count ?? 0), 0);
    return { stars, repos: own.length };
  } catch (err) {
    warn(`stats left as they are (${(err as Error).message})`);
    return null;
  }
}

// ------------------------------------------------------------------ formats

const enDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const faDate = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const faDigits = (n: number) => n.toLocaleString("fa-IR", { useGrouping: false });
const stripMarks = (s: string) => s.replace(/[‎‏؜]/g, "");

function dateLabel(iso: string, lang: Lang): string {
  const d = new Date(`${iso}T12:00:00Z`);
  return stripMarks(lang === "en" ? enDate.format(d) : faDate.format(d));
}

function texText(s: string): string {
  return s
    .replace(/\\/g, "\u0000")
    .replace(/([{}])/g, "\\$1")
    .replace(/([&%$#_])/g, "\\$1")
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}")
    .replace(/\u0000/g, "\\textbackslash{}");
}
const texUrl = (s: string) => s.replace(/([%#])/g, "\\$1");
const html = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function articlesBlock(posts: Post[], t: Target): string {
  const lines = posts.map((p) => {
    const date = dateLabel(p.date, t.lang);
    if (t.kind === "tex") {
      const title = t.lang === "fa" ? `\\lr{${texText(p.title)}}` : texText(p.title);
      return `\\article{${texUrl(p.href)}}{${title}}{${date}}`;
    }
    const dir = t.lang === "fa" ? ` lang="en" dir="ltr"` : "";
    return `          <li><a href="${html(p.href)}"${dir}>${html(p.title)}</a> <time datetime="${p.date}">${date}</time></li>`;
  });
  return lines.join("\n");
}

function statsLine(s: Stats, lang: Lang): string {
  return lang === "en"
    ? `${s.stars} stars across ${s.repos} public repositories`
    : `${faDigits(s.stars)} ستاره در ${faDigits(s.repos)} مخزن عمومی`;
}

// ------------------------------------------------------------------ rewrite

function replaceBlock(text: string, name: string, t: Target, body: string): string {
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const [open, close] =
    t.kind === "tex" ? [`% ${name}:START`, `% ${name}:END`] : [`<!-- ${name}:START -->`, `<!-- ${name}:END -->`];
  const re =
    t.kind === "tex"
      ? new RegExp(`(^${esc(open)}\\n)[\\s\\S]*?(^${esc(close)}$)`, "m")
      : new RegExp(`(${esc(open)})([\\s\\S]*?)(${esc(close)})`);
  const found = text.match(re);
  // In .tex a marker is a line of its own; a mention inside a comment does not count.
  const count = (m: string) =>
    t.kind === "tex" ? (text.match(new RegExp(`^${esc(m)}$`, "gm")) ?? []).length : text.split(m).length - 1;
  if (!found || count(open) !== 1 || count(close) !== 1) {
    throw new Error(`${t.path}: needs exactly one ${open} … ${close} pair`);
  }
  if (t.kind === "tex") return text.replace(re, (_m, a: string, b: string) => `${a}${body}\n${b}`);
  // HTML: a block that spans lines keeps its layout; an inline one stays inline.
  const inner = found[2] ?? "";
  if (inner.includes("\n")) {
    const indent = inner.match(/\n([ \t]*)$/)?.[1] ?? "";
    return text.replace(re, (_m, a: string, _i: string, b: string) => `${a}\n${body}\n${indent}${b}`);
  }
  return text.replace(re, (_m, a: string, _i: string, b: string) => `${a}${body}${b}`);
}

function stampHost(text: string, host: string): string {
  let out = text;
  for (const other of KNOWN_HOSTS) {
    if (other === host) continue;
    out = out.replace(new RegExp(`(?<![\\w.-])${other.replace(/\./g, "\\.")}(?![\\w-])`, "g"), host);
  }
  return out;
}

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main(): Promise<number> {
  const check = process.argv.includes("--check");
  const host = siteHost();
  const posts = loadPosts(arg("--archive") ?? ARCHIVE);
  const stats = await loadStats(arg("--repos") ?? REPOS_URL);

  // Build every file in memory first, so one bad file means nothing is written.
  const changes: { path: string; next: string }[] = [];
  for (const t of TARGETS) {
    const path = join(ROOT, t.path);
    const prev = readFileSync(path, "utf8");
    let next = prev;
    if (posts) next = replaceBlock(next, "ARTICLES", t, articlesBlock(posts, t));
    else replaceBlock(next, "ARTICLES", t, ""); // still insist the markers are there
    if (stats) next = replaceBlock(next, "STATS", t, statsLine(stats, t.lang));
    else replaceBlock(next, "STATS", t, "");
    next = stampHost(next, host);
    if (next !== prev) changes.push({ path: t.path, next });
  }

  if (check) {
    for (const c of changes) console.log(`refresh-cv: ${c.path} is out of date`);
    if (changes.length === 0) console.log("refresh-cv: all four files are current");
    return changes.length ? 1 : 0;
  }
  for (const c of changes) {
    writeFileSync(join(ROOT, c.path), c.next);
    console.log(`refresh-cv: updated ${c.path}`);
  }
  if (changes.length === 0) console.log("refresh-cv: nothing to change");
  else console.log("refresh-cv: rebuild the PDFs with ./cv/build.sh, then run cv/check_pdf.py");
  return 0;
}

main().then(
  (code) => process.exit(code),
  (err: unknown) => {
    console.error(`refresh-cv: ${(err as Error).message}`);
    process.exit(1);
  },
);
