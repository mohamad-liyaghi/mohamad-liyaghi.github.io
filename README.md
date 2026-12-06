# Mohamad Liyaghi's site

My personal site, in eight languages: English, فارسی, العربية, Türkçe,
Deutsch, Français, Español and Русский. Dark first, cobalt on near-black,
with a showcase of what I do and what to see first under the headline, my
GitHub year as a wall of lit windows, and a page for every project and article.

The address is set in `site.config.json`.

## Commands

```bash
npm ci
npm run dev          # dev server; serves the same HTML the build writes
npm run typecheck    # tsc --noEmit
npm run build        # typecheck, client bundle, prerender → dist/
npm run sync:medium  # merge new Medium posts into src/data/articles.json
npm run articles     # sync:medium, then copy the newest posts into both résumés
npm run sync:github  # refresh src/data/github.json (contribution calendar, stars)
```

Node 22 or newer.

## Pages

Every page exists under `/en/ /fa/ /ar/ /tr/ /de/ /fr/ /es/ /ru/`; Persian
and Arabic are right to left.

| Path | What it is |
|---|---|
| `/<lang>/` | Home: hero showcase, work, open source tools, projects, activity wall, articles, stack, about, contact |
| `/<lang>/work/` | Experience timeline, the four public tools, stack, about, résumé downloads |
| `/<lang>/projects/` and `/<lang>/projects/<slug>/` | Project index with a stack filter; a page per project with screenshots or an architecture drawing |
| `/<lang>/articles/` and `/<lang>/articles/<slug>/` | The AI Engineering series chapter by chapter and every article; a page per article with a short summary and a link to Medium |
| `/<lang>/contact/` | Email, social links, résumé |

`/` is a copy of `/en/` that sends a visitor to the language they picked
before, or to their browser's language. `404.html` is a real page.

## How it is built

The browser gets static HTML. React 19 renders every page at build time and
is never sent to the visitor.

- `src/routes.ts` lists every page; `src/i18n.ts` the languages.
- `src/copy/<lang>.ts` holds every string a visitor reads, including each
  page's `seo` title and description. `en.ts` is the source and the `Copy`
  type is derived from it, so a missing key in any language fails the
  typecheck.
- `src/components/` are plain functions of the copy and the data.
- `src/entry-server.tsx` turns a page into a full document: `lang` and `dir`,
  title, description, canonical, `hreflang` for all eight languages plus
  `x-default`, Open Graph per language (`/og/og-<lang>.png`), and JSON-LD
  (`Person`, `WebSite`, `ProfilePage`, `BreadcrumbList`, `BlogPosting`,
  `SoftwareSourceCode`).
- `scripts/prerender.mjs` runs after `vite build`. It writes every page, the
  root redirect, `404.html`, `sitemap.xml` (every page × language with
  alternates), `robots.txt` and `CNAME`, inlines the stylesheet, and fails the
  build if a title is over 60 characters, a description over 155, a page has
  more or less than one `<h1>`, or another domain appears.
- `src/client.ts` is the only script (about 8 KB): the motion kit (word
  reveals, scroll-triggered sections, count-ups, the hero's fade and the
  pinned scene), the theme button, the language menu, the contribution wall's
  tooltips and the index filters. Page transitions use the View Transitions
  API from CSS. Under `prefers-reduced-motion` everything is static, and
  without JavaScript every page still shows all its content.

## Data

- `src/data/articles.json` is the Medium archive. The build never fetches, so
  a build of a given commit always produces the same pages.
  `npm run sync:medium` (`scripts/sync-medium.ts`) merges the feed into it:
  posts are matched by id, nothing is removed, and every post's real cover is
  saved to `public/covers/<id>-{400,800,1600}.webp`, shown exactly as
  published and never cropped: a slot of another shape is filled with a
  blurred copy of the same cover. A post with no cover gets a type-only cover drawn in CSS.
- `public/img/` is the project and tool art: illustrations drawn with Nano
  Banana Pro on fal.ai from one shared style prompt (`scripts/art/prompts.json`),
  then cropped to each slot's exact shape at 1x and 2x. To redraw:
  `FAL_KEY=… node scripts/art/generate.mjs <masters-dir> [slug…]`, then
  `npm i --no-save sharp && node scripts/art/cut.mjs <masters-dir>`. The
  masters stay out of the repo. Sizes and alt text are in `src/data/art.ts`.
- `src/data/github.json` is the contribution calendar and repo stats behind
  the activity wall and the numbers. `npm run sync:github` refreshes it.
- `src/data/profile.ts` and `src/data/projects.ts` are the language-neutral
  facts.

## How articles stay current

Every Monday at 06:00 UTC `.github/workflows/articles.yml` runs
`npm run articles`: the sync above, then `scripts/refresh-cv.ts`, which copies
the newest articles into both résumés (see `cv/README.md`). If anything
changed it commits, pushes to `main` and deploys that commit. A new article
gets its own page in all eight languages automatically; until someone writes
its summary in `src/copy/*.ts`, the page shows the Medium subtitle.

## Design

- Palette: background `#07080c`, surfaces `#10131b`/`#171b26`, text
  `#f3f5fa`, muted `#a3abbb`, cobalt `#3d5cff` with `#8fa3ff` for text on
  dark. Light: `#f5f6fa`, white surfaces, text `#0b0d14`, cobalt `#2a48f5`.
- Type: Geist and Geist Mono; Vazirmatn for Persian and Arabic; the Cyrillic
  subset of Geist for Russian. Fonts are self-hosted per script
  (`scripts/fonts/fetch.mjs`), so a page downloads only what it uses.
- Icons: Lucide for the interface, Simple Icons for technology, inlined per
  page from `src/components/icons.ts`.
- Motion: ease `cubic-bezier(.22,1,.36,1)`, reveals of 20 px over 0.7 s when
  12% inside the viewport, word masks with a 55 ms stagger. Only transform,
  opacity and clip-path animate.

The mark is a butterfly built from four arcs: quarter-circle forewings that
meet like an M over two tapered hindwings. `scripts/og/mark.js` holds its
paths (a master hinted for 32 px and a cut for 16 px) and renders the
favicon, the app icons and the share cards from them
(`node scripts/og/build.mjs`); `src/components/Mark.tsx` draws the same
paths in the nav.

© Mohamad Liyaghi
