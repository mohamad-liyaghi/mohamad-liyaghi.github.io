/**
 * Every page of the site, in every language. The prerender writes one file
 * per entry of allPages(); the dev server resolves a URL with parsePath().
 */
import { LANGS, isLang, type Lang } from "./i18n";
import { ARTICLES } from "./lib/articles";
import { PROJECTS } from "./data/projects";

export type Route =
  | { kind: "home" }
  | { kind: "work" }
  | { kind: "projects" }
  | { kind: "project"; slug: string }
  | { kind: "articles" }
  | { kind: "article"; slug: string }
  | { kind: "contact" };

/** Root-relative path, always with a trailing slash. */
export function pathOf(lang: Lang, r: Route): string {
  switch (r.kind) {
    case "home":
      return `/${lang}/`;
    case "work":
      return `/${lang}/work/`;
    case "projects":
      return `/${lang}/projects/`;
    case "project":
      return `/${lang}/projects/${r.slug}/`;
    case "articles":
      return `/${lang}/articles/`;
    case "article":
      return `/${lang}/articles/${r.slug}/`;
    case "contact":
      return `/${lang}/contact/`;
  }
}

export function allRoutes(): Route[] {
  return [
    { kind: "home" },
    { kind: "work" },
    { kind: "projects" },
    ...PROJECTS.map((p) => ({ kind: "project" as const, slug: p.slug })),
    { kind: "articles" },
    ...ARTICLES.map((a) => ({ kind: "article" as const, slug: a.slug })),
    { kind: "contact" },
  ];
}

export function allPages(): { lang: Lang; route: Route; path: string }[] {
  return LANGS.flatMap((lang) => allRoutes().map((route) => ({ lang, route, path: pathOf(lang, route) })));
}

export function parsePath(path: string): { lang: Lang; route: Route } | null {
  const parts = path.split("/").filter(Boolean);
  const [lang, section, slug, extra] = parts;
  if (!lang || !isLang(lang) || extra) return null;
  if (!section) return { lang, route: { kind: "home" } };
  if (!slug) {
    if (section === "work" || section === "projects" || section === "articles" || section === "contact")
      return { lang, route: { kind: section } };
    return null;
  }
  if (section === "projects" && PROJECTS.some((p) => p.slug === slug)) return { lang, route: { kind: "project", slug } };
  if (section === "articles" && ARTICLES.some((a) => a.slug === slug)) return { lang, route: { kind: "article", slug } };
  return null;
}
