/**
 * The page, as a pure function of (copy, build context). It is rendered to
 * static HTML at build time and never runs in the browser: no hooks, no event
 * handlers. The two interactive controls carry data-action attributes that
 * src/client.ts picks up with one delegated listener.
 */
import type { Copy } from "../copy/types";
import { PROFILE, PROJECTS, ROLES, SOCIALS } from "../data/profile";
import { SHOWN, SYNCED_AT, TIER_2_END, type Essay, ESSAYS } from "../lib/essays";
import { day, month, num } from "../lib/format";
import { imageSize } from "../lib/image";

export type Ctx = { sha: string; year: string };

type P = { c: Copy };

export function Page({ c, ctx }: P & { ctx: Ctx }) {
  return (
    <>
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <Masthead c={c} />
      <main id="main" className="wrap">
        <Intro c={c} />
        <Essays c={c} />
        <Work c={c} />
        <Code c={c} />
        <Contact c={c} />
      </main>
      <Colophon c={c} ctx={ctx} />
    </>
  );
}

export function ThemeButton({ c }: P) {
  // Both labels are in the markup and CSS shows the one for the theme you'd
  // switch to, so the label is right on first paint without any script.
  const { toDark, toLight } = c.theme;
  return (
    <button type="button" className="masthead-link theme needs-js" data-action="toggle-theme">
      <span className="when-light">
        <span className="sr-only">{toDark.before}</span>
        {toDark.word}
        <span className="sr-only">{toDark.after}</span>
      </span>
      <span className="when-dark">
        <span className="sr-only">{toLight.before}</span>
        {toLight.word}
        <span className="sr-only">{toLight.after}</span>
      </span>
    </button>
  );
}

function Masthead({ c }: P) {
  const o = c.otherLang;
  return (
    <header className="masthead wrap">
      <h1 className="name">
        <a href={c.home}>{c.name}</a>
      </h1>
      <div className="masthead-end">
        <nav aria-label={c.navLabel} className="nav">
          <a className="masthead-link" href="#essays">
            {c.nav.essays}
          </a>
          <a className="masthead-link" href="#work">
            {c.nav.work}
          </a>
          <a className="masthead-link" href="#code">
            {c.nav.code}
          </a>
          <a className="masthead-link" href="#contact">
            {c.nav.contact}
          </a>
        </nav>
        <a className="masthead-link" href={o.href} lang={o.lang} hrefLang={o.lang} data-lang={o.lang}>
          {o.text}
        </a>
        <ThemeButton c={c} />
      </div>
    </header>
  );
}

function Intro({ c }: P) {
  const [before, company, after] = c.intro;
  return (
    <div className="hang intro-block">
      <p className="intro body">
        {before}
        <a className="link" href={PROFILE.companyUrl}>
          {company}
        </a>
        {after}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- essays */

function Essays({ c }: P) {
  const count = num(c, ESSAYS.length);
  const [before, medium, after] = c.essays.note(count);
  return (
    <section id="essays" className="section essays hang" aria-labelledby="essays-h">
      <h2 id="essays-h" className="sr-only">
        {c.essays.heading}
      </h2>
      <div className="stem">
        <div className="stem-mark" aria-hidden="true">
          <span className="stem-word">{c.essays.stem}</span>
          <span className="stem-count">{c.essays.count(count)}</span>
        </div>
        <p className="stem-note">
          {before}
          <a className="link" href={PROFILE.medium}>
            {medium}
          </a>
          {after}
        </p>
      </div>
      <div className="body">
        <ol className="rows">
          {SHOWN.map((e, i) =>
            i === 0 ? (
              <Lead key={e.id} c={c} e={e} />
            ) : i < TIER_2_END ? (
              <Tier2 key={e.id} c={c} e={e} />
            ) : (
              <Tier3 key={e.id} c={c} e={e} />
            ),
          )}
        </ol>
        <p className="after">
          <a className="link" href={PROFILE.medium}>
            {c.essays.all}
          </a>
        </p>
      </div>
    </section>
  );
}

type E = P & { e: Essay };

/**
 * The link text. English hangs the title off a visible "Stop" that screen
 * readers can't see (the stem is aria-hidden), so the word is repeated inside
 * the link, visually hidden. Persian uses its sentence, or falls back to the
 * English title when no sentence has been written yet.
 */
function EssayLink({ c, e, split }: E & { split?: boolean }) {
  const stem = e.stem ? <span className="sr-only">{`${c.essays.stem} `}</span> : null;
  if (c.lang === "fa") {
    if (e.gloss)
      return (
        <a href={e.href}>
          {stem}
          {e.gloss}
        </a>
      );
    return (
      <a href={e.href} lang="en" dir="ltr" className="fallback">
        {e.title}
      </a>
    );
  }
  if (split && e.sub) {
    // Main title and subtitle are set apart visually; the accessible name is
    // the title exactly as published.
    return (
      <a href={e.href} aria-label={e.title}>
        <span className="main">{e.main}</span>
        <span className="sub">{e.sub}</span>
      </a>
    );
  }
  return (
    <a href={e.href}>
      {stem}
      {e.display}
    </a>
  );
}

/** The original English title under a Persian sentence. */
function Original({ c, e }: E) {
  if (c.lang !== "fa" || !e.gloss) return null;
  return (
    <p className="orig" lang="en" dir="ltr">
      {e.title}
    </p>
  );
}

function Dek({ c, e }: E) {
  if (c.lang === "fa" || !e.dek) return null;
  return <p className="dek">{e.dek}</p>;
}

function Meta({ c, e, kind }: E & { kind: "lead" | "t2" | "t3" }) {
  const date = (
    <bdi>
      <time dateTime={e.date}>{day(c, e.date)}</time>
    </bdi>
  );
  if (kind === "t3") return <p className="meta">{date}</p>;
  const n = num(c, e.minutes);
  return (
    <p className="meta">
      {date}
      {c.sep}
      <bdi>{kind === "lead" ? c.essays.minutesLong(n) : c.essays.minutesShort(n)}</bdi>
    </p>
  );
}

function Lead({ c, e }: E) {
  const cover = e.image ? imageSize(e.image) : null;
  return (
    <li className="row lead">
      <article className={cover ? "lead-grid has-cover" : "lead-grid"}>
        <div className="lead-text">
          <p className="label">{c.essays.latest}</p>
          <h3 className="title t1">
            <EssayLink c={c} e={e} />
          </h3>
          <Original c={c} e={e} />
          <Dek c={c} e={e} />
          <Meta c={c} e={e} kind="lead" />
        </div>
        {e.image && cover ? (
          <img
            className="cover"
            src={e.image}
            srcSet={e.thumb ? `${e.thumb} 400w, ${e.image} 800w` : undefined}
            sizes="(min-width: 1024px) 22rem, (min-width: 640px) 16rem, 100vw"
            width={cover.width}
            height={cover.height}
            alt=""
            loading="eager"
            decoding="async"
          />
        ) : null}
      </article>
    </li>
  );
}

function Tier2({ c, e }: E) {
  return (
    <li className="row t2">
      <article className="t2-grid">
        <h3 className="title">
          <EssayLink c={c} e={e} />
        </h3>
        <Meta c={c} e={e} kind="t2" />
        <Original c={c} e={e} />
        <Dek c={c} e={e} />
      </article>
    </li>
  );
}

function Tier3({ c, e }: E) {
  return (
    <li className="row t3">
      <h3 className="title">
        <EssayLink c={c} e={e} split />
      </h3>
      <Meta c={c} e={e} kind="t3" />
    </li>
  );
}

/* ------------------------------------------------------------------ work */

function Work({ c }: P) {
  return (
    <section id="work" className="section hang" aria-labelledby="work-h">
      <h2 id="work-h" className="label stem-label">
        {c.work.heading}
      </h2>
      <div className="body">
        {ROLES.map((r) => {
          const t = c.work.roles[r.id];
          const dates = r.to ? c.range(month(c, r.from), month(c, r.to)) : c.rangeOpen(month(c, r.from));
          return (
            <article key={r.id} className="role">
              <h3 className="title">{t.role}</h3>
              <p className="meta role-dates">{dates}</p>
              <p className="role-org">
                {r.href ? (
                  <a className="link" href={r.href}>
                    {t.org}
                  </a>
                ) : (
                  t.org
                )}
                <span className="role-dates-inline">
                  {c.sep}
                  {dates}
                </span>
              </p>
              <p className="prose">{t.body}</p>
            </article>
          );
        })}
        <p className="linkrow resume">
          <span className="linkrow-label">{c.work.resume}</span>
          {c.work.resumeLinks.map((l) => (
            <a key={l.href} className="link" href={l.href}>
              {l.text}
            </a>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ code */

function Code({ c }: P) {
  return (
    <section id="code" className="section hang" aria-labelledby="code-h">
      <h2 id="code-h" className="label stem-label">
        {c.code.heading}
      </h2>
      <div className="body">
        <p className="lede">{c.code.lede}</p>
        <ul className="rows">
          {PROJECTS.map((p) => (
            <li key={p.id} className="row project">
              <h3 className="title">
                <bdi lang="en">{p.name}</bdi>
              </h3>
              <p className="meta" lang="en" dir="ltr">
                {p.year}
                {c.sep}
                {p.tech}
              </p>
              <p className="prose">{c.code.projects[p.id]}</p>
              <p className="linkrow">
                {p.play ? (
                  <a className="link" href={p.play}>
                    {c.code.play}
                    <span className="sr-only"> {p.name}</span>
                  </a>
                ) : null}
                <a className="link" href={p.source}>
                  {c.code.source}
                  <span className="sr-only"> {p.name}</span>
                </a>
              </p>
            </li>
          ))}
        </ul>
        <p className="after">
          <a className="link" href={PROFILE.github}>
            {c.code.more}
          </a>
        </p>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- contact */

function Contact({ c }: P) {
  const portrait = imageSize("/portrait.webp");
  return (
    <section id="contact" className="section hang" aria-labelledby="contact-h">
      <h2 id="contact-h" className="label stem-label">
        {c.contact.heading}
      </h2>
      <div className="body contact">
        <img
          className="portrait"
          src="/portrait.webp"
          width={portrait.width}
          height={portrait.height}
          alt={c.contact.portraitAlt}
          loading="lazy"
          decoding="async"
        />
        <p className="prose about">{c.contact.about}</p>
        <div className="reach">
          <p className="prose">{c.contact.emailLine}</p>
          <p className="email-row">
            <a className="email" href={`mailto:${PROFILE.email}`} dir="ltr" data-email="">
              {PROFILE.email}
            </a>
            <button
              type="button"
              className="btn needs-js"
              data-action="copy-email"
              data-label={c.contact.copy}
              data-done={c.contact.copied}
              data-status={c.contact.copiedStatus}
            >
              {c.contact.copy}
            </button>
          </p>
          <p className="sr-only" role="status" data-copy-status="" />
          <ul className="socials">
            {SOCIALS.map((s) => (
              <li key={s.id}>
                <a className="link" href={s.href}>
                  {c.contact.socials[s.id]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- colophon */

export function Colophon({ c, ctx }: P & { ctx: Ctx }) {
  return (
    <footer className="wrap">
      <div className="colophon">
        <p>{c.colophon.rights(ctx.year)}</p>
        <p>{c.colophon.synced(day(c, SYNCED_AT))}</p>
        <p className="colophon-links">
          <a href={`${PROFILE.repo}/commit/${ctx.sha}`} data-build={ctx.sha}>
            {c.colophon.build(ctx.sha)}
          </a>
          <a href={PROFILE.repo}>{c.colophon.source}</a>
        </p>
      </div>
    </footer>
  );
}
