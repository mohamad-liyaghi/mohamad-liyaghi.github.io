/**
 * Build-time renderer. scripts/prerender.mjs (production) and the dev server
 * plugin in vite.config.ts both call renderDocument(), so development shows
 * the HTML that ships. React renders static markup and never reaches the
 * browser; src/client.ts adds the motion on top.
 */
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { COPY, type Copy } from "./copy";
import { makeCtx, PageProvider, type Build } from "./components/ctx";
import { resetIcons, spriteMarkup } from "./components/Icon";
import { ArticlePage, Articles, Contact, Home, NotFound, ProjectPage, Projects, Work } from "./components/pages";
import { art } from "./data/art";
import { PROFILE } from "./data/profile";
import { projectBySlug } from "./data/projects";
import { LANGS, LANG_META, type Lang } from "./i18n";
import { ARTICLES, articleBySlug } from "./lib/articles";
import { allPages, pathOf, type Route } from "./routes";
import { abs, HOST, ORIGIN } from "./site";
import glossesFa from "./data/glosses.fa.json";

const GLOSS_FA: Record<string, string> = glossesFa;

export { HOST, ORIGIN, allPages };
export type { Build };

export type PageId = { lang: Lang; route: Route } | "root" | "404";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const FONT: Record<"latin" | "arabic" | "cyrillic", string> = {
  latin: "/fonts/geist-latin.woff2",
  arabic: "/fonts/vazirmatn-arabic.woff2",
  cyrillic: "/fonts/geist-cyrillic.woff2",
};
/**
 * Fonts a page preloads: its own script first, plus Latin wherever product
 * names and code sit inside Arabic or Cyrillic text, and Latin Extended for
 * Turkish (ğ, ş, İ), so no line repaints in a fallback face.
 */
const preloadsFor = (lang: Lang) => {
  const m = LANG_META[lang];
  const files = [FONT[m.script]];
  if (m.script !== "latin") files.push(FONT.latin);
  if (lang === "tr") files.push("/fonts/geist-latin-ext.woff2");
  return files.map(preloadFont);
};
const preloadFont = (href: string) => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`;

const ICONS = [
  `<link rel="icon" href="/favicon.ico" sizes="32x32">`,
  `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`,
  `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
  `<link rel="manifest" href="/site.webmanifest">`,
];

/**
 * `/` is a copy of `/en/`. A visitor who picked a language before goes back
 * to it; otherwise the browser's languages decide; otherwise English stays.
 */
const ROOT_REDIRECT = `<script>(function(){try{var L=${JSON.stringify(LANGS)},l=localStorage.getItem("lang");if(L.indexOf(l)<0){l=null;var n=navigator.languages||[navigator.language||""];for(var i=0;i<n.length&&!l;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(L.indexOf(c)>=0)l=c}}if(l&&l!=="en")location.replace("/"+l+"/"+location.hash)}catch(e){}})()</script>`;

/** Cut text to a limit at a word boundary, with an ellipsis. */
export function clip(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const at = cut.lastIndexOf(" ");
  return `${(at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,;:.·–—-]+$/, "")}…`;
}

type Seo = { title: string; description: string; type: "website" | "article" | "profile"; image: string; imageAlt: string; published?: string };

function seoFor(lang: Lang, c: Copy, r: Route): Seo {
  const og = { image: abs(`/og/og-${lang}.png`), imageAlt: c.seo.ogImageAlt };
  switch (r.kind) {
    case "home":
      return { ...c.seo.home, type: "profile", ...og };
    case "work":
      return { ...c.seo.work, type: "profile", ...og };
    case "projects":
      return { ...c.seo.projects, type: "website", ...og };
    case "articles":
      return { ...c.seo.articles, type: "website", ...og };
    case "contact":
      return { ...c.seo.contact, type: "website", ...og };
    case "project": {
      const item = c.projects.items[r.slug as keyof typeof c.projects.items];
      return { title: item.seo.title, description: item.seo.description, type: "website", ...og };
    }
    case "article": {
      const a = articleBySlug(r.slug)!;
      const gloss = lang === "fa" ? GLOSS_FA[a.id] : undefined;
      const base = gloss && gloss.length + c.seo.articleSuffix.length <= 60 ? gloss + c.seo.articleSuffix : a.title.length + c.seo.articleSuffix.length <= 60 ? a.title + c.seo.articleSuffix : a.main.length + c.seo.articleSuffix.length <= 60 ? a.main + c.seo.articleSuffix : clip(a.main, 60);
      const summary = (c.articles.summaries as Record<string, string | undefined>)[a.id] ?? a.dek;
      return {
        title: base,
        description: clip(c.seo.articleDescription(summary), 155),
        type: "article",
        image: a.cover ? abs(a.cover.src) : og.image,
        imageAlt: a.cover ? c.articles.detail.coverAlt(a.title) : og.imageAlt,
        published: a.date,
      };
    }
  }
}

function crumbsFor(lang: Lang, c: Copy, r: Route): { name: string; path: string }[] {
  const home = { name: c.nav.home, path: pathOf(lang, { kind: "home" }) };
  const sec = (k: "work" | "projects" | "articles" | "contact") => ({ name: c.nav[k], path: pathOf(lang, { kind: k }) });
  switch (r.kind) {
    case "home":
      return [];
    case "work":
    case "projects":
    case "articles":
    case "contact":
      return [home, sec(r.kind)];
    case "project":
      return [home, sec("projects"), { name: projectBySlug(r.slug)!.name, path: pathOf(lang, r) }];
    case "article":
      return [home, sec("articles"), { name: articleBySlug(r.slug)!.main, path: pathOf(lang, r) }];
  }
}

function jsonLd(lang: Lang, c: Copy, r: Route, seo: Seo): string {
  const url = abs(pathOf(lang, r));
  const person = {
    "@type": "Person",
    "@id": `${ORIGIN}/#person`,
    name: PROFILE.name,
    alternateName: ["Mohammad Liyaghi", COPY.fa.name],
    url: abs(`/${lang}/`),
    image: abs("/portrait.jpg"),
    jobTitle: c.seo.jobTitle,
    description: c.seo.personDescription,
    worksFor: { "@type": "Organization", name: PROFILE.company, url: PROFILE.companyUrl },
    email: `mailto:${PROFILE.email}`,
    knowsLanguage: ["fa", "en"],
    knowsAbout: ["Backend development", "AI engineering", "Large language models", "Python", "Go", "Django", "FastAPI", "PostgreSQL", "Kubernetes"],
    sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.medium, PROFILE.telegram],
  };
  const website = { "@type": "WebSite", "@id": `${ORIGIN}/#website`, name: PROFILE.name, url: abs("/"), inLanguage: LANGS, publisher: { "@id": `${ORIGIN}/#person` } };
  const page: Record<string, unknown> = {
    "@id": `${url}#page`,
    url,
    name: seo.title,
    description: seo.description,
    inLanguage: lang,
    isPartOf: { "@id": `${ORIGIN}/#website` },
  };
  const graph: Record<string, unknown>[] = [person, website];
  const crumbs = crumbsFor(lang, c, r);
  if (crumbs.length) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: abs(b.path) })),
    });
    page.breadcrumb = { "@id": `${url}#breadcrumb` };
  }
  if (r.kind === "home" || r.kind === "work") graph.push({ ...page, "@type": "ProfilePage", mainEntity: { "@id": `${ORIGIN}/#person` } });
  else if (r.kind === "contact") graph.push({ ...page, "@type": "ContactPage", mainEntity: { "@id": `${ORIGIN}/#person` } });
  else if (r.kind === "projects" || r.kind === "articles") graph.push({ ...page, "@type": "CollectionPage" });
  else if (r.kind === "article") {
    const a = articleBySlug(r.slug)!;
    graph.push({ ...page, "@type": "WebPage" });
    graph.push({
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: a.title,
      description: seo.description,
      datePublished: a.date,
      image: seo.image,
      author: { "@id": `${ORIGIN}/#person` },
      publisher: { "@id": `${ORIGIN}/#person` },
      mainEntityOfPage: { "@id": `${url}#page` },
      inLanguage: "en",
      timeRequired: `PT${a.minutes}M`,
      url: a.href,
      sameAs: a.href,
      isBasedOn: a.href,
      ...(a.chapter ? { isPartOf: { "@type": "CreativeWorkSeries", name: "AI Engineering" } } : {}),
    });
  } else if (r.kind === "project") {
    const p = projectBySlug(r.slug)!;
    graph.push({ ...page, "@type": "WebPage" });
    graph.push({
      "@type": "SoftwareSourceCode",
      "@id": `${url}#code`,
      name: p.name,
      description: seo.description,
      codeRepository: p.repo,
      programmingLanguage: p.kind === "typescript" ? "TypeScript" : "Python",
      runtimePlatform: p.kind === "typescript" ? "Web browser" : "Python",
      keywords: p.stack.map((s) => s.name).join(", "),
      dateCreated: p.year,
      author: { "@id": `${ORIGIN}/#person` },
      mainEntityOfPage: { "@id": `${url}#page` },
      inLanguage: lang,
      ...(p.live ? { url: abs(p.live) } : { url: p.repo }),
    });
  }
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;
}

const stageMain = art("orchestrator", "stage");
const stagePhone = art("orchestrator", "wide");

function pageHead(lang: Lang, c: Copy, r: Route, root: boolean): string {
  const seo = seoFor(lang, c, r);
  const url = abs(pathOf(lang, r));
  const m = LANG_META[lang];
  const preloads = preloadsFor(lang);
  if (r.kind === "home")
    preloads.push(
      `<link rel="preload" as="image" href="${stageMain.src}" imagesrcset="${stageMain.srcSet}" imagesizes="(max-width: 1280px) 58vw, 696px" media="(min-width: 621px)" fetchpriority="high">`,
      `<link rel="preload" as="image" href="${stagePhone.src}" imagesrcset="${stagePhone.srcSet}" imagesizes="92vw" media="(max-width: 620px)" fetchpriority="high">`,
    );
  if (r.kind === "project") {
    const banner = art(r.slug, "banner"), phone = art(r.slug, "wide");
    preloads.push(
      `<link rel="preload" as="image" href="${banner.src}" imagesrcset="${banner.srcSet}" imagesizes="(max-width: 1240px) 100vw, 1160px" media="(min-width: 621px)" fetchpriority="high">`,
      `<link rel="preload" as="image" href="${phone.src}" imagesrcset="${phone.srcSet}" imagesizes="100vw" media="(max-width: 620px)" fetchpriority="high">`,
    );
  }
  return [
    root ? ROOT_REDIRECT : "",
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}">`,
    `<meta name="author" content="${PROFILE.name}">`,
    `<link rel="canonical" href="${url}">`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(pathOf(l, r))}">`),
    `<link rel="alternate" hreflang="x-default" href="${abs(pathOf("en", r))}">`,
    `<link rel="alternate" type="application/rss+xml" title="Articles by Mohamad Liyaghi (Medium)" href="${PROFILE.mediumFeed}">`,
    ...ICONS,
    ...preloads,
    `<meta property="og:type" content="${seo.type}">`,
    `<meta property="og:site_name" content="${PROFILE.name}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${esc(seo.title)}">`,
    `<meta property="og:description" content="${esc(seo.description)}">`,
    `<meta property="og:image" content="${seo.image}">`,
    ...(seo.type === "article" ? [] : [`<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`]),
    `<meta property="og:image:alt" content="${esc(seo.imageAlt)}">`,
    `<meta property="og:locale" content="${m.ogLocale}">`,
    ...LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${LANG_META[l].ogLocale}">`),
    ...(seo.type === "profile" ? [`<meta property="profile:first_name" content="Mohamad">`, `<meta property="profile:last_name" content="Liyaghi">`] : []),
    ...(seo.published ? [`<meta property="article:published_time" content="${seo.published}">`, `<meta property="article:author" content="${PROFILE.medium}">`] : []),
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(seo.title)}">`,
    `<meta name="twitter:description" content="${esc(seo.description)}">`,
    `<meta name="twitter:image" content="${seo.image}">`,
    `<meta name="twitter:image:alt" content="${esc(seo.imageAlt)}">`,
    jsonLd(lang, c, r, seo),
  ]
    .filter(Boolean)
    .join("\n    ");
}

function notFoundHead(c: Copy): string {
  return [`<title>${esc(c.seo.notFound.title)}</title>`, `<meta name="robots" content="noindex">`, ...ICONS, preloadFont(FONT.latin)].join("\n    ");
}

/** Replace one placeholder, and fail loudly if the shell doesn't have it. */
function fill(html: string, placeholder: string, value: string): string {
  const at = html.indexOf(placeholder);
  if (at < 0) throw new Error(`renderDocument: the shell has no ${placeholder}`);
  return html.slice(0, at) + value + html.slice(at + placeholder.length);
}

export function pageSeo(lang: Lang, route: Route) {
  return seoFor(lang, COPY[lang], route);
}

export function renderDocument(page: PageId, shell: string, build: Build): string {
  const lang: Lang = typeof page === "object" ? page.lang : "en";
  const route: Route = typeof page === "object" ? page.route : { kind: "home" };
  const c = COPY[lang];
  const m = LANG_META[lang];
  let view: ReactNode;
  if (page === "404") view = <NotFound />;
  else if (route.kind === "home") view = <Home />;
  else if (route.kind === "work") view = <Work />;
  else if (route.kind === "projects") view = <Projects />;
  else if (route.kind === "project") view = <ProjectPage slug={route.slug} />;
  else if (route.kind === "articles") view = <Articles />;
  else if (route.kind === "article") view = <ArticlePage slug={route.slug} />;
  else view = <Contact />;
  resetIcons();
  const body = renderToStaticMarkup(<PageProvider value={makeCtx(lang, c, route, build)}>{view}</PageProvider>);
  let html = shell;
  html = fill(html, "data-ssr-attrs", `lang="${lang}" dir="${m.dir}" data-page="${page === "404" ? "404" : route.kind}"`);
  html = fill(html, "<!--app-head-->", page === "404" ? notFoundHead(c) : pageHead(lang, c, route, page === "root"));
  html = fill(html, "<!--app-body-->", spriteMarkup() + body);
  return html;
}

export function sitemapXml(lastmod: string): string {
  const routes = allPages().filter((p) => p.lang === "en");
  const urls = routes.flatMap(({ route }) => {
    const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(pathOf(l, route))}"/>`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(pathOf("en", route))}"/>`)
      .join("\n");
    const mod = route.kind === "article" ? (articleBySlug(route.slug)!.date > lastmod ? articleBySlug(route.slug)!.date : lastmod) : lastmod;
    return LANGS.map((l) => `  <url>\n    <loc>${abs(pathOf(l, route))}</loc>\n    <lastmod>${mod}</lastmod>\n${alternates}\n  </url>`);
  });
  const cvs = ["/cv.html", "/cv-fa.html"].map((p) => `  <url>\n    <loc>${abs(p)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...urls, ...cvs].join("\n")}
</urlset>
`;
}

export const robotsTxt = () => `User-agent: *\nAllow: /\n\nSitemap: ${abs("/sitemap.xml")}\n`;
export const ARTICLE_COUNT = ARTICLES.length;
