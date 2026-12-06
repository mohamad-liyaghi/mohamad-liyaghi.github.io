/** The frame around every page: floating nav, language menu, footer, breadcrumbs. */
import type { ReactNode } from "react";
import { RESUME } from "../data/profile";
import { LANGS, LANG_META } from "../i18n";
import { SYNCED_AT } from "../lib/articles";
import { pathOf, type Route } from "../routes";
import { usePage } from "./ctx";
import { Icon } from "./Icon";

type NavKey = "work" | "projects" | "articles" | "contact";
const NAV: NavKey[] = ["work", "projects", "articles", "contact"];

function section(r: Route): NavKey | null {
  if (r.kind === "work") return "work";
  if (r.kind === "projects" || r.kind === "project") return "projects";
  if (r.kind === "articles" || r.kind === "article") return "articles";
  if (r.kind === "contact") return "contact";
  return null;
}

function LangMenu() {
  const { lang, c, route } = usePage();
  const code = lang.toUpperCase();
  return (
    <div className="lang" data-lang>
      <button
        type="button"
        className="lang__btn"
        aria-haspopup="true"
        aria-expanded="false"
        aria-controls="lang-menu"
        aria-label={`${code} · ${c.lang.button(LANG_META[lang].native)}`}
      >
        <Icon name="i-globe" />
        <span>{code}</span>
        <Icon name="i-chevron-down" className="lang__chev" />
      </button>
      <div className="lang__menu" id="lang-menu" role="menu" aria-label={c.lang.menu}>
        {LANGS.map((l, i) => (
          <a
            key={l}
            role="menuitemradio"
            aria-checked={l === lang}
            {...(l === lang ? { "aria-current": "true" as const } : {})}
            href={pathOf(l, route)}
            hrefLang={l}
            lang={l}
            data-setlang={l}
            style={{ ["--n" as string]: i }}
          >
            <span className="lang__name">{LANG_META[l].native}</span>
            <span className="lang__code">{l.toUpperCase()}</span>
            <Icon name="i-check" className="lang__tick" />
          </a>
        ))}
      </div>
    </div>
  );
}

export function Nav() {
  const { c, to, route, lang } = usePage();
  const here = section(route);
  return (
    <header className="nav">
      <div className="nav__bar">
        <a className="brand" href={to({ kind: "home" })}{...(route.kind === "home" ? { "aria-current": "page" as const } : {})}>
          <span className="brand__mark" aria-hidden="true">
            ML
          </span>
          <span>{c.name}</span>
        </a>
        <nav className="nav__links" aria-label={c.nav.label}>
          {NAV.map((k) => (
            <a key={k} href={to({ kind: k })} {...(here === k ? { "aria-current": "page" as const } : {})}>
              {c.nav[k]}
            </a>
          ))}
        </nav>
        <details className="mnav">
          <summary aria-label={c.nav.label}>
            <Icon name="i-menu" className="mnav__open" />
            <Icon name="i-x" className="mnav__close" />
          </summary>
          <nav className="mnav__panel" aria-label={c.nav.label}>
            <a href={to({ kind: "home" })} {...(route.kind === "home" ? { "aria-current": "page" as const } : {})}>
              <Icon name="i-home" />
              {c.nav.home}
            </a>
            {NAV.map((k) => (
              <a key={k} href={to({ kind: k })} {...(here === k ? { "aria-current": "page" as const } : {})}>
                <Icon name={k === "work" ? "i-briefcase" : k === "projects" ? "i-code" : k === "articles" ? "i-book-open" : "i-mail"} />
                {c.nav[k]}
              </a>
            ))}
          </nav>
        </details>
        <span className="nav__sep" />
        <LangMenu />
        <button type="button" className="iconbtn" data-theme-toggle data-to-light={c.theme.toLight} data-to-dark={c.theme.toDark} aria-label={c.theme.toLight}>
          <Icon name="i-sun" className="t-sun" />
          <Icon name="i-moon" className="t-moon" />
        </button>
        <a className="btn btn--pri btn--sm" href={lang === "fa" ? RESUME.pdfFa : RESUME.pdfEn} aria-label={c.nav.resume}>
          <Icon name="i-download" />
          <span>{c.nav.resume}</span>
        </a>
      </div>
    </header>
  );
}

export function Footer() {
  const { c, to, route, build, d, lang, p } = usePage();
  return (
    <footer className="foot">
      <div className="foot__word" aria-hidden="true" data-reveal>
        elmohamad.dev
      </div>
      <div className="wrap">
        <div className="foot__row">
          <p className="foot__meta">
            <span>{c.footer.rights(p(Number(build.year)))}</span>
            <span>{c.footer.synced(d(SYNCED_AT))}</span>
            <a href="https://github.com/mohamad-liyaghi/mohamad-liyaghi.github.io" rel="noopener" data-build={build.sha}>
              {c.footer.build(build.sha)}
            </a>
          </p>
          <nav aria-label={c.footer.pages}>
            {(["home", ...NAV] as const).map((k) => (
              <a key={k} href={to({ kind: k })}>
                {c.nav[k]}
              </a>
            ))}
          </nav>
          <nav aria-label={c.lang.footer} className="foot__langs">
            {LANGS.map((l) => (
              <a key={l} href={pathOf(l, route)} hrefLang={l} lang={l} data-setlang={l} {...(l === lang ? { "aria-current": "true" as const } : {})}>
                {LANG_META[l].native}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  const { c, to } = usePage();
  const all = [{ label: c.nav.home, href: to({ kind: "home" }) }, ...items];
  return (
    <nav className="crumbs" aria-label={c.common.breadcrumb} data-reveal>
      <ol>
        {all.map((it, i) => (
          <li key={i}>
            {it.href && i < all.length - 1 ? <a href={it.href}>{it.label}</a> : <span aria-current="page">{it.label}</span>}
            {i < all.length - 1 ? <Icon name="i-chevron-down" className="crumbs__sep" /> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { c } = usePage();
  return (
    <>
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
