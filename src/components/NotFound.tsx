/**
 * The 404 page: both languages on one page, each hanging off its own stem
 * word. GitHub Pages serves it with status 404 at whatever URL was asked for,
 * so it never redirects and every path in it is absolute.
 */
import { COPY } from "../copy";
import type { Copy } from "../copy/types";

function Block({ c, level }: { c: Copy; level: 1 | 2 }) {
  const H = level === 1 ? "h1" : "h2";
  return (
    <section className="hang nf-block" lang={c.lang} dir={c.dir}>
      <div className="stem" aria-hidden="true">
        <span className="stem-word">{c.essays.stem}</span>
      </div>
      <div className="body">
        <H className="title t1">{c.notFound.title}</H>
        <p className="dek">{c.notFound.body}</p>
        <p className="after">
          <a className="link" href={c.home}>
            {c.notFound.link}
          </a>
        </p>
      </div>
    </section>
  );
}

export function NotFound() {
  const en = COPY.en;
  return (
    <>
      <a className="skip" href="#main">
        {en.skip}
      </a>
      <header className="masthead wrap">
        <p className="name">
          <a href={en.home}>{en.name}</a>
        </p>
      </header>
      <main id="main" className="wrap nf">
        <Block c={en} level={1} />
        <Block c={COPY.fa} level={2} />
      </main>
    </>
  );
}
