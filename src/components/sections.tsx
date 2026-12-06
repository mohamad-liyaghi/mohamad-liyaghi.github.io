/**
 * Sections shared by the home page and the inner pages. Each is a plain
 * function of the page context; the motion comes from data-* hooks that
 * src/client.ts reads (data-reveal, data-split, data-count, data-scroll).
 */
import type { CSSProperties } from "react";
import gh from "../data/github.json";
import { PROFILE, RESUME, ROLES, SOCIALS, STACK, TOOLS, TOOL_PRS, UPSTREAM, type RoleId } from "../data/profile";
import { PROJECTS, type Project } from "../data/projects";
import { ARTICLES, EARLIER, LATEST, SERIES, SERIES_LENGTH, TOTAL_MINUTES, type Article } from "../lib/articles";
import { month, monthsBetween, today } from "../lib/format";
import { usePage } from "./ctx";
import { Icon } from "./Icon";
import { Btn, Cover, Diagram, Eyebrow, Img, Meta, MetaItem, SecHead, Split, Tag, Win } from "./ui";
import { ACTIVE_DAYS, Wall } from "./Wall";

const YEARS = Math.floor(monthsBetween(`${PROFILE.since}-06`, today().slice(0, 7)) / 12);
const i = (k: number) => ({ "--i": k }) as CSSProperties;

/* ------------------------------------------------------------------ hero */

export function Hero() {
  const { c, to, n, lang } = usePage();
  const latestCover = LATEST.cover ?? SERIES.find((a) => a.cover)?.cover;
  return (
    <section className="hero" data-hero data-scroll="leave">
      <div className="hero__copy">
        <p className="pill" data-reveal>
          <span className="dot" />
          <img src="/media/zebracat-mark.png" alt="" width="22" height="22" />
          <span>
            {c.hero.pill.before} <b>{c.hero.pill.org}</b>
          </span>
        </p>
        <h1 className="hero__title" data-split>
          <span className="t1">{c.hero.title1}</span>
          <br />
          <span className="t2">
            {c.hero.title2} <em>{c.hero.title2em}</em>
            {c.hero.title2end}
          </span>
        </h1>
        <p className="hero__sub" data-reveal>
          {c.hero.sub.before}
          <b>{c.name}</b>
          {c.hero.sub.after}
        </p>
        <div className="hero__cta" data-reveal>
          <Btn href={to({ kind: "work" })} iconEnd="i-arrow-down">
            {c.hero.ctaWork}
          </Btn>
          <Btn href={to({ kind: "articles" })} kind="sec" icon="i-book-open">
            {c.hero.ctaArticles}
          </Btn>
        </div>
        <p className="hero__note" data-reveal>
          {c.hero.note(n(YEARS))}
          {c.common.sep}
          <a href={lang === "fa" ? RESUME.pdfFa : RESUME.pdfEn}>{c.hero.resumePdf}</a>
          {c.common.sep}
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </p>
      </div>
      <div className="stage" role="img" aria-label={c.hero.stageLabel}>
        <div className="stage__glow" />
        <div className="stage__rig">
          <Win className="win--l" bar="FoodAnywhere · Grafana">
            <img src="/media/foodanywhere-grafana-800.webp" alt="" width="800" height="473" fetchPriority="low" />
          </Win>
          <Win className="win--r" bar="medium.com/@el_mohamad">
            {latestCover ? <img className="cover" src={latestCover.thumb} alt="" width="400" height="225" style={{ objectPosition: "right top" }} /> : null}
          </Win>
          <Win className="win--main" bar="elmohamad.dev/web-orchestrator">
            <img
              src="/media/orchestrator-1440.webp"
              srcSet="/media/orchestrator-800.webp 800w, /media/orchestrator-1440.webp 1440w"
              sizes="(max-width: 620px) 92vw, 760px"
              alt=""
              width="1440"
              height="900"
              fetchPriority="high"
            />
          </Win>
          <div className="chip chip--1">
            <span className="chip__ic">
              <Icon name="i-star" />
            </span>
            <span>
              <b>{c.hero.chipStars(n(gh.stars))}</b>
              {c.hero.chipStarsSub(n(gh.repos))}
            </span>
          </div>
          <div className="chip chip--2">
            <span className="chip__ic">
              <Icon name="s-go" />
            </span>
            <span dir="ltr">
              <b>zebracat-cli</b>
              {TOOL_PRS.cliVersion} · Go
            </span>
          </div>
          <div className="chip chip--3">
            <span className="chip__ic">
              <Icon name="i-activity" />
            </span>
            <span>
              <b>{n(gh.total)}</b>
              {c.hero.chipContribSub}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Proof() {
  const { c } = usePage();
  const items = [
    { icon: "s-github" as const, t: "github.com/mohamad-liyaghi" },
    { icon: "s-pypi" as const, t: c.proof.pypi },
    { icon: "s-npm" as const, t: c.proof.npm },
    { icon: "s-medium" as const, t: "medium.com/@el_mohamad" },
    { icon: "s-go" as const, t: c.proof.releases },
    { icon: "s-github" as const, t: "github.com/zebracatai" },
    { icon: "s-linkedin" as const, t: "linkedin.com/in/mohamad-liyaghi" },
  ];
  const set = (hidden: boolean) => (
    <ul className="marquee__set" aria-hidden={hidden || undefined}>
      {items.map((it, k) => (
        <li key={k}>
          <Icon name={it.icon} />
          <bdi>{it.t}</bdi>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="proof" role="region" aria-label={c.proof.label}>
      <div className="marquee__track">
        {set(false)}
        {set(true)}
      </div>
    </div>
  );
}

export function Stats() {
  const { c, n } = usePage();
  const rows = [
    { v: YEARS, icon: "i-briefcase" as const, l: c.stats.years },
    { v: gh.stars, icon: "i-star" as const, l: c.stats.stars },
    { v: gh.repos, icon: "i-git-branch" as const, l: c.stats.repos },
    { v: ARTICLES.length, icon: "i-pen-line" as const, l: c.stats.articles },
    { v: gh.total, icon: "i-activity" as const, l: c.stats.contributions },
  ];
  return (
    <div className="wrap">
      <ul className="stats" data-reveal>
        {rows.map((r) => (
          <li className="stat" key={r.l}>
            <div className="stat__n" data-count={r.v}>
              {n(r.v)}
            </div>
            <div className="stat__l">
              <Icon name={r.icon} />
              {r.l}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ work */

function roleSpan(from: string, to: string | null) {
  const end = to ?? today().slice(0, 7);
  const total = monthsBetween(from, end);
  return { years: Math.floor(total / 12), months: total % 12 };
}

export function Role({ id, minis }: { id: RoleId; minis?: boolean }) {
  const { c, m, to } = usePage();
  const role = ROLES.find((r) => r.id === id)!;
  const copy = c.work.roles[id];
  const span = roleSpan(role.from, role.to);
  return (
    <article className="card role" data-reveal>
      <div className="role__top">
        {id === "zebracat" ? (
          <a className="role__logo" href={PROFILE.companyUrl} rel="noopener" aria-label="Zebracat">
            <img className="only-dark" src="/media/zebracat-logo-white.png" alt="Zebracat" width="134" height="34" />
            <img className="only-light" src="/media/zebracat-logo-black.png" alt="Zebracat" width="131" height="34" />
          </a>
        ) : (
          <span className="mono-tile" aria-hidden="true">
            ML
          </span>
        )}
        <div className="role__who">
          <h3>{copy.role}</h3>
          <p>{copy.org}</p>
        </div>
        <div className="role__when">
          <b>{c.common.range(month(m.locale, role.from), role.to ? month(m.locale, role.to) : c.common.now)}</b>
          <span>
            {c.common.duration(span.years, span.months)}
            {c.common.sep}
            {c.common.remote}
          </span>
        </div>
      </div>
      <p className="role__body">{copy.body}</p>
      <div className="role__chips">
        {id === "zebracat" ? (
          <>
            {copy.chips.map((t, k) => (
              <Tag key={t} icon={(["i-server", "i-bot", "i-layers"] as const)[k] ?? null}>
                {t}
              </Tag>
            ))}
            <Tag icon="i-globe" href={PROFILE.companyUrl}>
              zebracat.ai
            </Tag>
          </>
        ) : (
          role.stack.map((s) => (
            <Tag key={s.name} icon={s.icon}>
              {s.name}
            </Tag>
          ))
        )}
      </div>
      {minis && id === "zebracat" ? (
        <div className="minis" data-stagger>
          {TOOLS.map((tool) => (
            <a className="mini" key={tool.id} href={`${to({ kind: "work" })}#tools`}>
              <Icon name={tool.icon} />
              <span>
                <b>{tool.name}</b>
                <span>{tool.where}</span>
              </span>
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export function Timeline() {
  return (
    <div className="tl" data-scroll="enter">
      <span className="tl__fill" />
      <Role id="zebracat" minis />
      <Role id="freelance" />
    </div>
  );
}

export function ResumeCard() {
  const { c } = usePage();
  return (
    <div className="card cv" data-reveal>
      <div className="cv__t">
        <Icon name="i-file-text" />
        <span>
          <b>{c.work.resume.title}</b>
          <span>{c.work.resume.sub}</span>
        </span>
      </div>
      <div className="cv__a">
        <Btn href={RESUME.pdfEn} small icon="i-download">
          {c.work.resume.pdfEn}
        </Btn>
        <Btn href={RESUME.pdfFa} small kind="sec" icon="i-download">
          {c.work.resume.pdfFa}
        </Btn>
        <Btn href={RESUME.viewEn} small kind="sec" iconEnd="i-arrow-up-right">
          {c.work.resume.online}
        </Btn>
        <Btn href={RESUME.viewFa} small kind="sec" iconEnd="i-arrow-up-right">
          {c.work.resume.onlineFa}
        </Btn>
      </div>
    </div>
  );
}

export function WorkPreview({ n: num }: { n: number }) {
  const { c, to } = usePage();
  return (
    <section className="sec wrap" id="work">
      <SecHead eyebrow={c.work.eyebrow} n={num} title={c.work.h2} lede={c.work.lede} />
      <Timeline />
      <ResumeCard />
      <div className="more" data-reveal>
        <Btn href={to({ kind: "work" })} kind="sec" iconEnd="i-arrow-right">
          {c.work.more}
        </Btn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ tools scene */

export function Tools({ n: num, title, id = "oss" }: { n?: number; title?: { a: string; b: string }; id?: string }) {
  const { c, n } = usePage();
  return (
    <section className="sec" id={id}>
      <div className="wrap pin" data-scroll="pin" data-steps={TOOLS.length}>
        <div className="pin__sticky">
          <div className="viz" aria-hidden="true">
            {TOOLS.map((tool, k) => {
              const t = c.oss.tools[tool.id];
              return (
                <div key={tool.id} className={k === 0 ? "viz__panel on" : "viz__panel"} data-step={k}>
                  <div className="viz__head">
                    <span className="viz__ic">
                      <Icon name={tool.icon} />
                    </span>
                    <div>
                      <h3 dir="ltr">{tool.name}</h3>
                      <p>{tool.where}</p>
                    </div>
                  </div>
                  <div className="viz__body">
                    {tool.install.map((cmd) => (
                      <div className="cmd" key={cmd} dir="ltr">
                        <span>{cmd}</span>
                      </div>
                    ))}
                    {tool.agents ? (
                      <ul className="agents">
                        {tool.agents.map((a) => (
                          <li key={a}>
                            <Icon name="i-bot" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <ul className="vfacts">
                      {t.facts.map((f) => (
                        <li key={f}>
                          <Icon name="i-check" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="viz__foot">
                    <span>{tool.id === "cli" ? `${TOOL_PRS.cliVersion}` : tool.where.split(" · ")[1]}</span>
                    <span className="arrow">
                      GitHub
                      <Icon name="i-arrow-up-right" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div>
            <div className="pin__head">
              <Eyebrow n={num}>{c.oss.eyebrow}</Eyebrow>
              <Split text={title ?? c.oss.h2} />
            </div>
            <ol className="steps">
              {TOOLS.map((tool, k) => (
                <li key={tool.id}>
                  <div className={k === 0 ? "step on" : "step"} data-step={k}>
                    <button type="button" className="step__t" data-step-go={k}>
                      <Icon name={tool.icon} />
                      <span dir="ltr">{tool.name}</span>
                      <small>{n(k + 1).padStart(2, n(0))}</small>
                    </button>
                    <p>{c.oss.tools[tool.id].summary}</p>
                    {tool.install[0] ? (
                      <code className="step__cmd" dir="ltr">
                        $ {tool.install[0]}
                      </code>
                    ) : null}
                    <a className="arrow step__link" href={tool.href} rel="noopener">
                      <span dir="ltr">github.com/zebracatai/{tool.href.split("/").pop()}</span>
                      <Icon name="i-arrow-up-right" />
                    </a>
                  </div>
                </li>
              ))}
            </ol>
            <div className="pin__rail">
              <i />
            </div>
            <p className="prs">
              <span>
                <Icon name="i-git-pull-request" />
                {c.oss.prs(n(TOOL_PRS.opened))}
              </span>
              <span>
                <b>{n(TOOL_PRS.merged)}</b> {c.oss.merged("").trim()}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- projects */

export function Stars({ p }: { p: Project }) {
  const { c, n } = usePage();
  return (
    <>
      <span className="star" aria-label={c.common.stars(n(p.stars))}>
        <Icon name="i-star" />
        {n(p.stars)}
      </span>
      <span className="star" aria-label={c.common.forks(n(p.forks))}>
        <Icon name="i-git-fork" />
        {n(p.forks)}
      </span>
    </>
  );
}

export function StackIcons({ p }: { p: Project }) {
  return (
    <div className="icons">
      {p.stack.map((s) =>
        s.icon ? (
          <span key={s.name} title={s.name}>
            <Icon name={s.icon} />
            <span className="sr">{s.name}</span>
          </span>
        ) : null,
      )}
    </div>
  );
}

export function ProjectVisual({ p, eager }: { p: Project; eager?: boolean }) {
  const { c } = usePage();
  const item = c.projects.items[p.slug as keyof typeof c.projects.items];
  const shot = p.shots[0];
  if (shot && p.slug !== "fastquora") {
    return (
      <Img
        src={shot.wide ?? shot.src}
        alt={item.shots[0] ?? p.name}
        eager={eager}
        vt={`proj-${p.slug}`}
      />
    );
  }
  return p.diagram ? (
    <div className="dia__wrap" style={{ viewTransitionName: `proj-${p.slug}` }}>
      <Diagram data={p.diagram} label={item.diagram} />
    </div>
  ) : null;
}

export function FeaturedProject({ p }: { p: Project }) {
  const { c, to } = usePage();
  const item = c.projects.items[p.slug as keyof typeof c.projects.items];
  return (
    <article className="card feat card--hover" data-reveal>
      <a className="feat__img" href={to({ kind: "project", slug: p.slug })} tabIndex={-1} aria-hidden="true">
        <Img src="/media/orchestrator-1440.webp" srcSet="/media/orchestrator-800.webp 800w, /media/orchestrator-1440.webp 1440w" sizes="(max-width: 860px) 100vw, 700px" alt="" vt={`proj-${p.slug}`} />
      </a>
      <div className="feat__body">
        <div className="row">
          {p.stack.map((s) => (
            <Tag key={s.name} icon={s.icon}>
              {s.name}
            </Tag>
          ))}
        </div>
        <h3>
          <a href={to({ kind: "project", slug: p.slug })} style={{ viewTransitionName: `ptitle-${p.slug}` }}>
            {p.name}
          </a>
        </h3>
        <p>{item.summary}</p>
        <div className="row feat__cta">
          {p.live ? (
            <Btn href={p.live} small icon="i-play">
              {c.projects.play}
            </Btn>
          ) : null}
          <Btn href={to({ kind: "project", slug: p.slug })} small kind="sec" iconEnd="i-arrow-right">
            {c.projects.details}
          </Btn>
          <Btn href={p.repo} small kind="sec" icon="s-github" external>
            {c.common.source}
          </Btn>
        </div>
      </div>
    </article>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  const { c, to, p: plain } = usePage();
  const item = c.projects.items[p.slug as keyof typeof c.projects.items];
  return (
    <a className="card proj" href={to({ kind: "project", slug: p.slug })} data-reveal data-kind={p.kind}>
      <div className="proj__img">
        <ProjectVisual p={p} />
      </div>
      <div className="proj__body">
        <div className="proj__top">
          <h3 style={{ viewTransitionName: `ptitle-${p.slug}` }}>{p.name}</h3>
          <Stars p={p} />
        </div>
        <p>{item.summary}</p>
        <div className="row proj__foot">
          <StackIcons p={p} />
          <span className="mono">{plain(Number(p.year))}</span>
        </div>
      </div>
    </a>
  );
}

export function MoreCard() {
  const { c, n, p } = usePage();
  return (
    <a className="card proj proj--more" href={PROFILE.github} rel="noopener" data-reveal>
      <h3>{c.projects.more.title}</h3>
      <div className="kv">
        <div>
          <b data-count={gh.repos}>{n(gh.repos)}</b>
          <span>{c.projects.more.repos}</span>
        </div>
        <div>
          <b data-count={gh.stars}>{n(gh.stars)}</b>
          <span>{c.projects.more.stars}</span>
        </div>
        <div>
          <b data-count={gh.followers}>{n(gh.followers)}</b>
          <span>{c.projects.more.followers}</span>
        </div>
        <div>
          <b>{p(PROFILE.since)}</b>
          <span>{c.projects.more.first}</span>
        </div>
      </div>
      <span className="arrow">
        <Icon name="s-github" />
        mohamad-liyaghi
        <Icon name="i-arrow-up-right" />
      </span>
    </a>
  );
}

export function ProjectsPreview({ n: num }: { n: number }) {
  const { c, to } = usePage();
  const [feat, ...rest] = PROJECTS;
  return (
    <section className="sec wrap" id="projects">
      <SecHead eyebrow={c.projects.eyebrow} n={num} title={c.projects.h2} lede={c.projects.lede} />
      <FeaturedProject p={feat!} />
      <div className="grid3" data-stagger>
        {rest.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
        <MoreCard />
      </div>
      <div className="more" data-reveal>
        <Btn href={to({ kind: "projects" })} kind="sec" iconEnd="i-arrow-right">
          {c.projects.all}
        </Btn>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- activity */

export function Activity({ n: num }: { n: number }) {
  const { c, n, d } = usePage();
  return (
    <section className="sec wrap" id="activity">
      <header className="sec__head sec__head--row">
        <div>
          <Eyebrow n={num}>{c.activity.eyebrow}</Eyebrow>
          <Split text={c.activity.h2} />
        </div>
      </header>
      <div className="card act__wall" data-reveal>
        <div className="act__h">
          <b>
            <span data-count={gh.total}>{n(gh.total)}</span> {c.activity.total("").trim()}
          </b>
          <span>{c.activity.sub(n(ACTIVE_DAYS))}</span>
        </div>
        <Wall />
      </div>
      <div className="act__pr card" data-reveal>
        <h3>
          <Icon name="i-git-pull-request" />
          {c.activity.upstream.h}
        </h3>
        <div className="act__prs">
          {UPSTREAM.map((pr) => (
            <a className="pr" key={pr.href} href={pr.href} rel="noopener">
              <Icon name="i-git-pull-request" />
              <span>
                <b dir="ltr">{pr.title}</b>
                <span>
                  <bdi>{pr.repo}</bdi>
                  {c.common.sep}
                  {pr.state === "open" ? c.activity.upstream.open : c.activity.upstream.merged}
                  {c.common.sep}
                  {d(pr.date)}
                </span>
              </span>
            </a>
          ))}
          <a className="arrow pr__all" href={`https://github.com/pulls?q=is%3Apr+author%3A${PROFILE.githubLogin}+is%3Apublic`} rel="noopener">
            {c.activity.upstream.all}
            <Icon name="i-arrow-up-right" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- articles */

export function ArticleMeta({ a, short }: { a: Article; short?: boolean }) {
  const { c, n, d } = usePage();
  return (
    <Meta>
      <MetaItem icon="i-calendar">
        <time dateTime={a.date}>{d(a.date)}</time>
      </MetaItem>
      <MetaItem icon="i-clock">{short ? c.common.minShort(n(a.minutes)) : c.common.minRead(n(a.minutes))}</MetaItem>
      {short ? null : <MetaItem icon="s-medium">Medium</MetaItem>}
    </Meta>
  );
}

export function ReelCard({ a }: { a: Article }) {
  const { c, to, p } = usePage();
  return (
    <a className="card reel__c" href={to({ kind: "article", slug: a.slug })}>
      <div className="reel__img">
        <Cover a={a} vt />
      </div>
      <div className="reel__b">
        <span className="mono acc">{c.common.chapter(p(a.chapter ?? a.number, 2))}</span>
        <h4 lang="en" dir="ltr">
          {a.title}
        </h4>
        <ArticleMeta a={a} short />
      </div>
    </a>
  );
}

export function SeriesProgress() {
  const { c, n } = usePage();
  const done = Math.min(SERIES.length, SERIES_LENGTH);
  return (
    <div className="prog">
      <div className="prog__t">
        <span>{c.articles.progress(n(done), n(SERIES_LENGTH))}</span>
        <span>{n(Math.round((done / SERIES_LENGTH) * 100))}%</span>
      </div>
      <div className="prog__bar" aria-hidden="true">
        {Array.from({ length: SERIES_LENGTH }, (_, k) => (
          <i key={k} className={k < done ? "on" : undefined} style={i(k)} />
        ))}
      </div>
    </div>
  );
}

export function EarlierRow({ a }: { a: Article }) {
  const { to, p, d, n, c } = usePage();
  return (
    <a className="orow" href={to({ kind: "article", slug: a.slug })} data-kind={a.chapter ? "series" : "earlier"}>
      <span className="orow__n">{p(a.number, 2)}</span>
      <span className="orow__t" lang="en" dir="ltr">
        {a.title}
      </span>
      <span className="meta">
        <span>{d(a.date)}</span>
        <span>{c.common.minShort(n(a.minutes))}</span>
      </span>
      <Icon name="i-arrow-up-right" />
    </a>
  );
}

export function ArticlesPreview({ n: num }: { n: number }) {
  const { c, to, n, p } = usePage();
  const a = LATEST;
  const summary = (c.articles.summaries as Record<string, string | undefined>)[a.id] ?? a.dek;
  return (
    <section className="sec wrap" id="articles">
      <header className="sec__head">
        <Eyebrow n={num}>{c.articles.eyebrow}</Eyebrow>
        <h2 className="h2" data-split>
          <span className="t1">{c.articles.h2.a}</span>{" "}
          <span className="t2">
            {c.articles.h2.b} <em>{c.articles.h2em}</em>
            {c.articles.h2end}
          </span>
        </h2>
        <p className="lede" data-reveal>
          {c.articles.lede(n(ARTICLES.length), n(Math.round(TOTAL_MINUTES / 60)))}
        </p>
      </header>
      <a className="card lead" href={to({ kind: "article", slug: a.slug })} data-reveal>
        <div className="lead__img">
          <Cover a={a} wide vt alt={c.articles.detail.coverAlt(a.title)} />
        </div>
        <div className="lead__body">
          <div className="row">
            <span className="tag tag--acc">
              <Icon name="i-zap" />
              {c.common.latest}
            </span>
            {a.chapter ? <span className="tag">{`AI Engineering · ${c.common.chapter(p(a.chapter, 2))}`}</span> : null}
          </div>
          <h3 lang="en" dir="ltr">
            {a.title}
          </h3>
          <p>{summary}</p>
          <ArticleMeta a={a} />
          <span className="arrow">
            {c.articles.read}
            <Icon name="i-arrow-right" className="ic--flip" />
          </span>
        </div>
      </a>
      <div className="series" data-reveal>
        <div className="series__h">
          <div>
            <h3>{c.articles.seriesH}</h3>
            <p>{c.articles.seriesP}</p>
          </div>
          <SeriesProgress />
        </div>
        <div className="reel" tabIndex={0} role="region" aria-label={c.articles.reelLabel}>
          {SERIES.map((s) => (
            <ReelCard key={s.id} a={s} />
          ))}
          {Array.from({ length: SERIES_LENGTH - SERIES.length }, (_, k) => (
            <div className="card reel__c reel__c--next" key={k}>
              <Icon name="i-pen-line" />
              <b>{c.common.chapter(p(SERIES.length + k + 1, 2))}</b>
              <span>{c.common.notWritten}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="older" data-reveal>
        <h3>{c.articles.earlierH}</h3>
        {EARLIER.map((e) => (
          <EarlierRow key={e.id} a={e} />
        ))}
      </div>
      <div className="more" data-reveal>
        <Btn href={to({ kind: "articles" })} kind="sec" iconEnd="i-arrow-right">
          {c.articles.all(n(ARTICLES.length))}
        </Btn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ stack */

export function Stack({ n: num, title }: { n?: number; title?: { a: string; b: string } }) {
  const { c } = usePage();
  return (
    <section className="sec wrap" id="stack">
      <SecHead eyebrow={c.stack.eyebrow} n={num} title={title ?? c.stack.h2} />
      <div className="stack" data-stagger>
        {STACK.map((g) => (
          <div className="card sg" key={g.id} data-reveal>
            <h3>
              <Icon name={g.icon} />
              {c.stack.groups[g.id]}
            </h3>
            <ul>
              {g.items.map((it) => (
                <li key={it.name}>
                  <Tag icon={it.icon}>{it.name}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ about */

export function About({ n: num, title }: { n?: number; title?: { a: string; b: string } }) {
  const { c } = usePage();
  return (
    <section className="sec wrap" id="about">
      <SecHead eyebrow={c.about.eyebrow} n={num} title={title ?? c.about.h2} />
      <div className="about">
        <figure className="card portrait" data-reveal="clip">
          <img src="/portrait.webp" alt={c.about.portraitAlt} width="480" height="600" loading="lazy" decoding="async" />
          <figcaption>
            <b>{c.name}</b>
            <span>{c.about.caption}</span>
          </figcaption>
        </figure>
        <div className="card bio" data-reveal>
          <p>
            {c.about.bio.a}
            <span>{c.about.bio.b}</span>
          </p>
          <div className="now">
            <Icon name="i-book-open" />
            <div>
              <b>{c.about.nowLabel}</b>
              <p>{c.about.now}</p>
            </div>
          </div>
          <ul className="facts">
            {c.about.facts.map((f, k) => (
              <li key={f.b}>
                <Icon name={(["i-graduation-cap", "i-languages", "i-braces"] as const)[k] ?? "i-check"} />
                <span>
                  <b>{f.b}</b>
                  <span>{f.s}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- contact */

export function Socials() {
  const { c } = usePage();
  return (
    <div className="socials" data-stagger>
      {SOCIALS.map((s) => (
        <a className="soc" key={s.id} href={s.href} rel="me noopener">
          <span className="soc__ic">
            <Icon name={s.icon} />
          </span>
          <span>
            <b>{c.contact.socials[s.id]}</b>
            <span dir="ltr">{s.handle}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

export function Mail() {
  const { c } = usePage();
  return (
    <div className="mail">
      <a href={`mailto:${PROFILE.email}`} data-email>
        {PROFILE.email}
      </a>
      <button type="button" className="btn btn--pri btn--sm needs-js" data-copy={PROFILE.email} data-done={c.common.copied}>
        <Icon name="i-copy" />
        <span data-copy-label>{c.common.copy}</span>
      </button>
      <span className="sr" role="status" data-copy-status data-msg={c.common.copiedStatus} />
    </div>
  );
}

export function ContactCard({ as = "h2", title }: { as?: "h1" | "h2"; title?: { a: string; b: string } }) {
  const { c } = usePage();
  return (
    <div className="card contact" id="contact" data-reveal>
      <p className="eyebrow eyebrow--c">{c.contact.eyebrow}</p>
      <Split as={as} text={title ?? c.contact.h2} />
      <Mail />
      <Socials />
    </div>
  );
}
