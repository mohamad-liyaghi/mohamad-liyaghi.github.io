/**
 * Build-time renderer. scripts/prerender.mjs (production) and the dev server
 * plugin in vite.config.ts both call renderDocument(), so what you see in
 * development is the same HTML that ships. React never reaches the browser.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { NotFound } from "./components/NotFound";
import { Page, type Ctx } from "./components/Page";
import { COPY } from "./copy";
import type { Copy } from "./copy/types";
import { PROFILE } from "./data/profile";
import { abs, HOST, ORIGIN } from "./site";

export type PageId = "en" | "fa" | "root" | "404";
export type { Ctx };
export { HOST, ORIGIN };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const FONT = {
  latin: "/fonts/mona-sans-latin.woff2",
  persian: "/fonts/vazirmatn-arabic.woff2",
};

const preload = (href: string) => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`;

const icons = [
  `<link rel="icon" href="/favicon.ico" sizes="32x32">`,
  `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`,
  `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
];

/**
 * `/` is a copy of `/en/`. A visitor whose stored language is Persian, or who
 * has none stored and a Persian browser, is sent on to `/fa/`.
 */
const ROOT_REDIRECT = `<script>(function(){try{var l=localStorage.getItem("lang");if(l==="fa"||(!l&&/^fa\\b/i.test(navigator.language||"")))location.replace("/fa/")}catch(e){}})()</script>`;

function jsonLd(c: Copy): string {
  const url = abs(c.home);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${ORIGIN}/#person`,
        name: COPY.en.name,
        alternateName: COPY.fa.name,
        url,
        image: abs("/portrait.jpg"),
        jobTitle: "Software Engineer",
        worksFor: { "@type": "Organization", name: "Zebracat", url: PROFILE.companyUrl },
        email: `mailto:${PROFILE.email}`,
        knowsLanguage: ["fa", "en"],
        knowsAbout: ["Software Engineering", "Backend Development", "AI Engineering", "Python", "Go"],
        sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.medium, PROFILE.telegram],
      },
      {
        "@type": "WebSite",
        "@id": `${ORIGIN}/#website`,
        name: c.name,
        url,
        inLanguage: c.lang,
        author: { "@id": `${ORIGIN}/#person` },
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

function pageHead(c: Copy, root: boolean): string {
  const other = c.lang === "en" ? COPY.fa : COPY.en;
  const url = abs(c.home);
  const image = abs("/og-cover.png");
  return [
    root ? ROOT_REDIRECT : "",
    `<title>${esc(c.head.title)}</title>`,
    `<meta name="description" content="${esc(c.head.description)}">`,
    `<meta name="author" content="${esc(COPY.en.name)}">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="alternate" hreflang="en" href="${abs("/en/")}">`,
    `<link rel="alternate" hreflang="fa" href="${abs("/fa/")}">`,
    `<link rel="alternate" hreflang="x-default" href="${abs("/en/")}">`,
    `<link rel="alternate" type="application/rss+xml" title="Essays by Mohamad Liyaghi (Medium)" href="${PROFILE.mediumFeed}">`,
    ...icons,
    preload(c.lang === "fa" ? FONT.persian : FONT.latin),
    `<meta property="og:type" content="profile">`,
    `<meta property="og:site_name" content="${esc(c.name)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${esc(c.head.title)}">`,
    `<meta property="og:description" content="${esc(c.head.description)}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(c.head.ogImageAlt)}">`,
    `<meta property="og:locale" content="${c.ogLocale}">`,
    `<meta property="og:locale:alternate" content="${other.ogLocale}">`,
    `<meta property="profile:first_name" content="Mohamad">`,
    `<meta property="profile:last_name" content="Liyaghi">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(c.head.title)}">`,
    `<meta name="twitter:description" content="${esc(c.head.description)}">`,
    `<meta name="twitter:image" content="${image}">`,
    `<meta name="twitter:image:alt" content="${esc(c.head.ogImageAlt)}">`,
    jsonLd(c),
  ]
    .filter(Boolean)
    .join("\n    ");
}

function notFoundHead(): string {
  return [
    `<title>${esc(COPY.en.notFound.pageTitle)}</title>`,
    `<meta name="robots" content="noindex">`,
    ...icons,
    preload(FONT.latin),
  ].join("\n    ");
}

/** Replace one placeholder, and fail loudly if the shell doesn't have it. */
function fill(html: string, placeholder: string, value: string): string {
  const at = html.indexOf(placeholder);
  if (at < 0) throw new Error(`renderDocument: the shell has no ${placeholder}`);
  return html.slice(0, at) + value + html.slice(at + placeholder.length);
}

export function renderDocument(page: PageId, shell: string, ctx: Ctx): string {
  const c = COPY[page === "fa" ? "fa" : "en"];
  const body = renderToStaticMarkup(page === "404" ? <NotFound /> : <Page c={c} ctx={ctx} />);
  let html = shell;
  html = fill(html, "data-ssr-attrs", `lang="${c.lang}" dir="${c.dir}"`);
  html = fill(html, "<!--app-head-->", page === "404" ? notFoundHead() : pageHead(c, page === "root"));
  html = fill(html, "<!--app-body-->", body);
  return html;
}

export function sitemapXml(lastmod: string): string {
  const alternates = ["en", "fa"]
    .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(`/${l}/`)}"/>`)
    .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs("/en/")}"/>`)
    .join("\n");
  const pages = ["/en/", "/fa/"].map(
    (p) => `  <url>\n    <loc>${abs(p)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
  );
  const cvs = ["/cv.html", "/cv-fa.html"].map((p) => `  <url>\n    <loc>${abs(p)}</loc>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pages, ...cvs].join("\n")}
</urlset>
`;
}

export const robotsTxt = () => `User-agent: *\nAllow: /\n\nSitemap: ${abs("/sitemap.xml")}\n`;
