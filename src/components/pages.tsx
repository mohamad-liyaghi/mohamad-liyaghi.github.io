/** One component per page template. */
import type { ReactNode } from "react";
import glossesFa from "../data/glosses.fa.json";
import { PROFILE, RESUME } from "../data/profile";
import { PROJECTS, projectBySlug } from "../data/projects";
import { ARTICLES, SERIES, SERIES_LENGTH, articleBySlug } from "../lib/articles";
import { imageSize } from "../lib/image";
import { usePage } from "./ctx";
import { Icon } from "./Icon";
import { Crumbs, Shell } from "./Layout";
import {
  About,
  Activity,
  ArticleMeta,
  ArticlesPreview,
  ContactCard,
  EarlierRow,
  FeaturedProject,
  Hero,
  Mail,
  MoreCard,
  ProjectCard,
  ProjectsPreview,
  Proof,
  ReelCard,
  ResumeCard,
  SeriesProgress,
  Socials,
  Stack,
  StackIcons,
  Stars,
  Stats,
  Timeline,
  Tools,
} from "./sections";
import { Btn, Cover, Diagram, Img, SecHead, Split, Tag } from "./ui";

const GLOSS_FA: Record<string, string> = glossesFa;

export function Home() {
  return (
    <Shell>
      <Hero />
      <Proof />
      <Stats />
      <WorkHome />
      <Tools n={2} />
      <ProjectsPreview n={3} />
      <Activity n={4} />
      <ArticlesPreview n={5} />
      <Stack n={6} />
      <About n={7} />
      <section className="wrap">
        <ContactCard />
      </section>
    </Shell>
  );
}

function WorkHome() {
  const { c, to } = usePage();
  return (
    <section className="sec wrap" id="work">
      <SecHead eyebrow={c.work.eyebrow} n={1} title={c.work.h2} lede={c.work.lede} />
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

/** The top of every inner page: breadcrumbs, eyebrow, the page's one h1, a lede. */
function PageHead({ crumbs, eyebrow, title, lede, children }: { crumbs: { label: string; href?: string }[]; eyebrow: string; title: { a: string; b: string }; lede?: string; children?: ReactNode }) {
  return (
    <section className="phead wrap" data-hero>
      <Crumbs items={crumbs} />
      <p className="eyebrow" data-reveal>
        {eyebrow}
      </p>
      <Split as="h1" text={title} className="h1" />
      {lede ? (
        <p className="lede" data-reveal>
          {lede}
        </p>
      ) : null}
      {children}
    </section>
  );
}

export function Work() {
  const { c } = usePage();
  return (
    <Shell>
      <PageHead crumbs={[{ label: c.nav.work }]} eyebrow={c.work.page.eyebrow} title={c.work.page.h1} lede={c.work.page.lede}>
        <div className="phead__cta" data-reveal>
          <Btn href={RESUME.pdfEn} icon="i-download">
            {c.work.resume.pdfEn}
          </Btn>
          <Btn href={RESUME.pdfFa} kind="sec" icon="i-download">
            {c.work.resume.pdfFa}
          </Btn>
        </div>
      </PageHead>
      <section className="sec sec--tight wrap" id="experience">
        <h2 className="h3" data-reveal>
          {c.work.page.timelineH}
        </h2>
        <Timeline />
        <ResumeCard />
      </section>
      <Tools id="tools" title={c.work.page.toolsH} />
      <Stack title={c.work.page.stackH} />
      <About title={c.work.page.aboutH} />
      <section className="wrap">
        <ContactCard />
      </section>
    </Shell>
  );
}

export function Projects() {
  const { c, n } = usePage();
  const [feat, ...rest] = PROJECTS;
  const kinds = ["typescript", "django", "fastapi"] as const;
  return (
    <Shell>
      <PageHead crumbs={[{ label: c.nav.projects }]} eyebrow={c.projects.page.eyebrow} title={c.projects.page.h1} lede={c.projects.page.lede} />
      <section className="wrap sec--flush">
        <FeaturedProject p={feat!} />
        <div className="filters needs-js" role="group" aria-label={c.projects.page.filterLabel} data-filter="projects" data-reveal>
          <button type="button" aria-pressed="true" data-f="all">
            {c.projects.page.all}
            <span className="filters__n">{n(PROJECTS.length - 1)}</span>
          </button>
          {kinds
            .filter((k) => rest.some((p) => p.kind === k))
            .map((k) => (
              <button type="button" aria-pressed="false" data-f={k} key={k}>
                {c.projects.page.kinds[k]}
                <span className="filters__n">{n(rest.filter((p) => p.kind === k).length)}</span>
              </button>
            ))}
        </div>
        <div className="grid3" data-stagger data-filtered="projects">
          {rest.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
          <MoreCard />
        </div>
      </section>
      <section className="wrap">
        <ContactCard />
      </section>
    </Shell>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  const { c, to, p: plain } = usePage();
  const p = projectBySlug(slug)!;
  const item = c.projects.items[p.slug as keyof typeof c.projects.items];
  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length]!;
  const nextItem = c.projects.items[next.slug as keyof typeof c.projects.items];
  const shots = p.shots.map((s, k) => ({ ...s, alt: item.shots[k] ?? p.name }));
  return (
    <Shell>
      <section className="phead wrap" data-hero>
        <Crumbs items={[{ label: c.nav.projects, href: to({ kind: "projects" }) }, { label: p.name }]} />
        <div className="pd__top">
          <div>
            <p className="eyebrow" data-reveal>
              {item.tagline}
            </p>
            <h1 className="h1 pd__title" data-split style={{ viewTransitionName: `ptitle-${p.slug}` }}>
              {p.name}
            </h1>
            <p className="lede" data-reveal>
              {item.summary}
            </p>
            <div className="row pd__links" data-reveal>
              {p.live ? (
                <Btn href={p.live} icon="i-play">
                  {c.projects.detail.live}
                </Btn>
              ) : null}
              <Btn href={p.repo} kind={p.live ? "sec" : "pri"} icon="s-github" external>
                {c.projects.detail.repo}
              </Btn>
            </div>
          </div>
          <dl className="pd__facts card" data-reveal>
            <div>
              <dt>{c.projects.detail.year}</dt>
              <dd>{plain(Number(p.year))}</dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd className="row">
                <Stars p={p} />
              </dd>
            </div>
            <div>
              <dt>{c.projects.detail.stack}</dt>
              <dd>
                <StackIcons p={p} />
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="wrap pd__hero" data-reveal="clip">
        <div className="pd__visual card">
          {p.slug === "orchestrator" ? (
            <Img src="/media/orchestrator-1440.webp" srcSet="/media/orchestrator-800.webp 800w, /media/orchestrator-1440.webp 1440w" sizes="(max-width: 1240px) 100vw, 1160px" alt={shots[0]!.alt} eager vt={`proj-${p.slug}`} />
          ) : shots[0] && p.slug !== "fastquora" ? (
            <Img src={shots[0].src} srcSet={shots[0].wide ? `${shots[0].wide} 800w, ${shots[0].src} ${imageSize(shots[0].src).width}w` : undefined} sizes="(max-width: 1240px) 100vw, 1160px" alt={shots[0].alt} eager vt={`proj-${p.slug}`} />
          ) : p.diagram ? (
            <div className="dia__wrap dia__wrap--big" style={{ viewTransitionName: `proj-${p.slug}` }}>
              <Diagram data={p.diagram} label={item.diagram} />
            </div>
          ) : null}
        </div>
      </section>
      <section className="sec sec--tight wrap pd__body">
        <div className="pd__text" data-reveal>
          <h2 className="h3">{c.projects.detail.what}</h2>
          {item.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
        <div className="pd__side" data-reveal>
          <h2 className="h3">{c.projects.detail.how}</h2>
          <ul className="vfacts vfacts--big">
            {item.features.map((f) => (
              <li key={f}>
                <Icon name="i-check" />
                {f}
              </li>
            ))}
          </ul>
          <h3 className="h4">{c.projects.detail.stack}</h3>
          <div className="row">
            {p.stack.map((s) => (
              <Tag key={s.name} icon={s.icon}>
                {s.name}
              </Tag>
            ))}
          </div>
        </div>
      </section>
      {p.diagram && (p.slug === "orchestrator" || shots.length) ? (
        <section className="sec sec--tight wrap">
          <h2 className="h3" data-reveal>
            {c.projects.detail.architecture}
          </h2>
          <div className="card pd__dia" data-reveal>
            <Diagram data={p.diagram} label={item.diagram} />
          </div>
        </section>
      ) : null}
      {shots.length > (p.slug === "fastquora" ? 0 : 1) ? (
        <section className="sec sec--tight wrap">
          <h2 className="h3" data-reveal>
            {c.projects.detail.shots}
          </h2>
          <div className="shots" data-stagger>
            {shots.slice(p.slug === "fastquora" ? 0 : 1).map((s) => (
              <figure className="card shot" key={s.src} data-reveal>
                <Img src={s.src} alt={s.alt} />
                <figcaption>{s.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}
      <section className="sec sec--tight wrap">
        <a className="card nextp" href={to({ kind: "project", slug: next.slug })} data-reveal>
          <span className="mono acc">{c.projects.detail.next}</span>
          <b>{next.name}</b>
          <span>{nextItem.tagline}</span>
          <Icon name="i-arrow-right" className="ic--flip" />
        </a>
        <div className="more" data-reveal>
          <Btn href={to({ kind: "projects" })} kind="sec" icon="i-list">
            {c.projects.detail.back}
          </Btn>
        </div>
      </section>
    </Shell>
  );
}

export function Articles() {
  const { c, to, p, n } = usePage();
  return (
    <Shell>
      <PageHead crumbs={[{ label: c.nav.articles }]} eyebrow={c.articles.page.eyebrow} title={c.articles.page.h1} lede={c.articles.page.lede}>
        <div className="phead__cta" data-reveal>
          <Btn href={PROFILE.medium} icon="s-medium" iconEnd="i-arrow-up-right" external>
            {c.articles.mediumAll}
          </Btn>
        </div>
      </PageHead>
      <section className="wrap sec--flush" id="series">
        <div className="series__h" data-reveal>
          <div>
            <h2 className="h3">{c.articles.page.chaptersH}</h2>
            <p>{c.articles.page.chaptersLede}</p>
          </div>
          <SeriesProgress />
        </div>
        <ol className="chapters" data-stagger>
          {Array.from({ length: SERIES_LENGTH }, (_, k) => {
            const a = SERIES.find((s) => s.chapter === k + 1);
            return a ? (
              <li key={k} data-reveal>
                <ReelCard a={a} />
              </li>
            ) : (
              <li key={k} data-reveal>
                <div className="card reel__c reel__c--next">
                  <Icon name="i-pen-line" />
                  <b>{c.common.chapter(p(k + 1, 2))}</b>
                  <span>{c.common.notWritten}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
      <section className="sec sec--tight wrap" id="all">
        <div className="list__h" data-reveal>
          <h2 className="h3">{c.articles.page.listH}</h2>
          <div className="filters needs-js" role="group" aria-label={c.articles.page.filterLabel} data-filter="articles">
            <button type="button" aria-pressed="true" data-f="all">
              {c.articles.page.filters.all}
              <span className="filters__n">{n(ARTICLES.length)}</span>
            </button>
            <button type="button" aria-pressed="false" data-f="series">
              {c.articles.page.filters.series}
              <span className="filters__n">{n(SERIES.length)}</span>
            </button>
            <button type="button" aria-pressed="false" data-f="earlier">
              {c.articles.page.filters.earlier}
              <span className="filters__n">{n(ARTICLES.length - SERIES.length)}</span>
            </button>
          </div>
        </div>
        <div className="older" data-filtered="articles" data-reveal>
          {ARTICLES.map((a) => (
            <EarlierRow key={a.id} a={a} />
          ))}
        </div>
        <div className="more" data-reveal>
          <Btn href={to({ kind: "contact" })} kind="sec" icon="i-mail">
            {c.nav.contact}
          </Btn>
        </div>
      </section>
    </Shell>
  );
}

export function ArticlePage({ slug }: { slug: string }) {
  const { c, to, p, lang, n, d } = usePage();
  const a = articleBySlug(slug)!;
  const idx = ARTICLES.indexOf(a);
  const newer = ARTICLES[idx - 1];
  const older = ARTICLES[idx + 1];
  const summary = (c.articles.summaries as Record<string, string | undefined>)[a.id] ?? a.dek;
  const gloss = lang === "fa" ? GLOSS_FA[a.id] : undefined;
  const more = ARTICLES.filter((x) => x !== a && x !== newer && x !== older).slice(0, 3);
  return (
    <Shell>
      <article className="art">
        <section className="phead wrap" data-hero>
          <Crumbs items={[{ label: c.nav.articles, href: to({ kind: "articles" }) }, { label: a.main }]} />
          <div className="row" data-reveal>
            {a.chapter ? (
              <span className="tag tag--acc">
                <Icon name="i-book-open" />
                {`${c.articles.detail.seriesName} · ${c.common.chapter(p(a.chapter, 2))}`}
              </span>
            ) : (
              <span className="tag">{`No. ${p(a.number, 2)}`}</span>
            )}
          </div>
          <h1 className="h1 art__title" lang="en" dir="ltr" data-split>
            {a.title}
          </h1>
          {gloss ? (
            <p className="art__gloss" data-reveal>
              {gloss}
            </p>
          ) : null}
          <p className="lede" lang="en" dir="ltr" data-reveal>
            {a.dek}
          </p>
          <div className="art__meta" data-reveal>
            <ArticleMeta a={a} />
          </div>
        </section>
        <section className="wrap art__cover" data-reveal="clip">
          <div className="card art__frame">
            <Cover a={a} wide eager vt alt={c.articles.detail.coverAlt(a.title)} />
          </div>
        </section>
        <section className="wrap art__body">
          <div className="art__main" data-reveal>
            <h2 className="h3">{c.articles.detail.summaryH}</h2>
            <p className="art__sum">{summary}</p>
            <div className="art__cta card">
              <p>{c.articles.detail.cta}</p>
              <a className="btn btn--pri" href={a.href} rel="noopener">
                <Icon name="s-medium" />
                <span>{c.articles.detail.readOnMedium}</span>
                <Icon name="i-arrow-up-right" className="ic--go" />
              </a>
            </div>
          </div>
          <dl className="art__facts card" data-reveal>
            <div>
              <dt>{c.articles.detail.published}</dt>
              <dd>
                <time dateTime={a.date}>{d(a.date)}</time>
              </dd>
            </div>
            <div>
              <dt>{c.articles.detail.reading}</dt>
              <dd>{c.common.minRead(n(a.minutes))}</dd>
            </div>
            {a.chapter ? (
              <div>
                <dt>{c.articles.detail.series}</dt>
                <dd>
                  {c.articles.detail.seriesName} · {c.common.chapter(p(a.chapter, 2))}
                </dd>
              </div>
            ) : null}
            <div>
              <dt>Medium</dt>
              <dd>
                <a href={a.href} rel="noopener" className="arrow">
                  @el_mohamad
                  <Icon name="i-arrow-up-right" />
                </a>
              </dd>
            </div>
          </dl>
        </section>
      </article>
      <nav className="wrap pn" aria-label={c.articles.detail.moreH} data-reveal>
        {newer ? (
          <a className="card pn__a" href={to({ kind: "article", slug: newer.slug })} rel="prev">
            <span className="mono">
              <Icon name="i-arrow-left" className="ic--flip" />
              {c.articles.detail.prev}
            </span>
            <b lang="en" dir="ltr">
              {newer.title}
            </b>
          </a>
        ) : (
          <span />
        )}
        {older ? (
          <a className="card pn__a pn__a--next" href={to({ kind: "article", slug: older.slug })} rel="next">
            <span className="mono">
              {c.articles.detail.next}
              <Icon name="i-arrow-right" className="ic--flip" />
            </span>
            <b lang="en" dir="ltr">
              {older.title}
            </b>
          </a>
        ) : null}
      </nav>
      <section className="sec sec--tight wrap">
        <h2 className="h3" data-reveal>
          {c.articles.detail.moreH}
        </h2>
        <div className="grid3 grid3--reel" data-stagger>
          {more.map((m) => (
            <div key={m.id} data-reveal>
              <ReelCard a={m} />
            </div>
          ))}
        </div>
        <div className="more" data-reveal>
          <Btn href={to({ kind: "articles" })} kind="sec" icon="i-list">
            {c.articles.detail.back}
          </Btn>
        </div>
      </section>
    </Shell>
  );
}

export function Contact() {
  const { c, lang } = usePage();
  return (
    <Shell>
      <section className="phead phead--c wrap" data-hero>
        <Crumbs items={[{ label: c.nav.contact }]} />
        <div className="card contact contact--page">
          <p className="eyebrow eyebrow--c" data-reveal>
            {c.contact.eyebrow}
          </p>
          <Split as="h1" text={c.contact.page.h1} />
          <p className="lede lede--c" data-reveal>
            {c.contact.page.lede}
          </p>
          <Mail />
        </div>
      </section>
      <section className="sec sec--tight wrap">
        <h2 className="h3" data-reveal>
          {c.contact.page.elsewhereH}
        </h2>
        <Socials />
      </section>
      <section className="sec sec--tight wrap">
        <div className="card cv" data-reveal>
          <div className="cv__t">
            <Icon name="i-file-text" />
            <span>
              <b>{c.contact.page.cvH}</b>
              <span>{c.contact.page.cvP}</span>
            </span>
          </div>
          <div className="cv__a">
            <Btn href={lang === "fa" ? RESUME.pdfFa : RESUME.pdfEn} small icon="i-download">
              {lang === "fa" ? c.work.resume.pdfFa : c.work.resume.pdfEn}
            </Btn>
            <Btn href={lang === "fa" ? RESUME.pdfEn : RESUME.pdfFa} small kind="sec" icon="i-download">
              {lang === "fa" ? c.work.resume.pdfEn : c.work.resume.pdfFa}
            </Btn>
            <Btn href={RESUME.viewEn} small kind="sec" iconEnd="i-arrow-up-right">
              {c.work.resume.online}
            </Btn>
            <Btn href={RESUME.viewFa} small kind="sec" iconEnd="i-arrow-up-right">
              {c.work.resume.onlineFa}
            </Btn>
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function NotFound() {
  const { c, to } = usePage();
  const links = [
    { k: "work" as const, icon: "i-briefcase" as const },
    { k: "projects" as const, icon: "i-code" as const },
    { k: "articles" as const, icon: "i-book-open" as const },
    { k: "contact" as const, icon: "i-mail" as const },
  ];
  return (
    <Shell>
      <section className="phead phead--404 wrap" data-hero>
        <p className="nf__code" aria-hidden="true" data-reveal>
          404
        </p>
        <p className="eyebrow" data-reveal>
          <Icon name="i-compass" />
          {c.notFound.eyebrow}
        </p>
        <h1 className="h1" data-split>
          {c.notFound.h1}
        </h1>
        <p className="lede" data-reveal>
          {c.notFound.body}
        </p>
        <div className="nf__links" data-stagger>
          {links.map((l) => (
            <a className="mini" key={l.k} href={to({ kind: l.k })} data-reveal>
              <Icon name={l.icon} />
              <span>
                <b>{c.nav[l.k]}</b>
              </span>
            </a>
          ))}
        </div>
        <div className="phead__cta" data-reveal>
          <Btn href={to({ kind: "home" })} icon="i-home">
            {c.notFound.home}
          </Btn>
        </div>
      </section>
    </Shell>
  );
}
