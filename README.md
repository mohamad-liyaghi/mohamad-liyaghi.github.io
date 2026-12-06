# Mohamad Liyaghi's site

My personal site, in English and Persian. Every essay I publish on Medium has a
title that starts with "Stop", so the home page is that list: one large word
pinned beside the titles, newest first. Work, open source code and contact
follow as short sections on the same grid.

The address is set in `site.config.json`.

## Commands

```bash
npm ci
npm run dev          # dev server; serves the same HTML the build writes
npm run typecheck    # tsc --noEmit
npm run build        # typecheck, client bundle, prerender → dist/
npm run sync:medium  # merge new Medium posts into src/data/articles.json
npm run articles     # sync:medium, then copy the newest posts into both résumés
```

Node 22 or newer.

## How it is built

The browser gets static HTML. React 19 renders both pages at build time and is
never sent to the visitor.

- `src/components/` are plain functions of the copy and the data. They have no
  state, effects or event handlers.
- `src/entry-server.tsx` turns a page id into a full HTML document: `lang` and
  `dir`, title, description, canonical, `hreflang`, Open Graph, JSON-LD and the
  right font preload.
- `scripts/prerender.mjs` runs after `vite build`. It writes `/en/`, `/fa/`, `/`
  (a copy of `/en/` that sends Persian browsers on to `/fa/`) and `404.html`,
  plus `sitemap.xml`, `robots.txt` and `CNAME`. It inlines the stylesheet and
  fails the build if a placeholder is left over or another domain appears.
- `src/client.ts` is the only script on the page, about 1.4 KB. It runs the
  theme button and the Copy button and remembers the language you pick.
  Without JavaScript both buttons are hidden and everything else works.

Dependencies are `react` and `react-dom`. Tailwind 4 supplies the reset; the
rest of the styling is `src/styles.css`.

## Writing data

`src/data/articles.json` is the archive the list is built from. It is
committed, and the build never fetches anything, so a build of a given commit
always produces the same page.

`npm run sync:medium` (`scripts/sync-medium.ts`) fetches the Medium feed and
merges it into the archive:

- Posts are matched by the id at the end of their URL. A post that has dropped
  out of the feed (it only holds the latest ten) stays in the archive. Nothing
  is ever removed.
- Every feed item is validated first. If the fetch fails or anything looks
  wrong, the files are left untouched and the script still exits 0.
- Covers for the three newest posts are saved to `public/covers/` as
  `<id>-400.webp` and `<id>-800.webp`. Older covers are deleted.
- A run that finds nothing new writes nothing, so a scheduled job can commit
  only when `git status` shows a change.

## How articles stay current

Every Monday at 06:00 UTC `.github/workflows/articles.yml` runs
`npm run articles`: the sync above, then `scripts/refresh-cv.ts`, which copies
the four newest essays from the archive into both résumés (see
`cv/README.md`). The archive is the only place the Medium feed lands, so the
site, the résumés and the GitHub profile README (refreshed at 06:10 from this
file) always list the same posts.

If a résumé source changed, the job rebuilds both PDFs with XeLaTeX and fails
before committing if either one grew past a page or lost the newest title.
Then it commits as Mohamad Liyaghi (`Sync essays from Medium (YYYY-MM-DD)`),
pushes to `main`, and deploys that commit by calling `deploy.yml` (a push made
with the workflow's own token starts no other workflow). No change means no
commit and no deploy. If Medium is unreachable the job changes nothing and
still succeeds. Run it by hand from the Actions tab; tick "Deploy even if
nothing changed" to redeploy anyway.

The Persian page shows each essay as a Persian sentence that completes
«دیگر», from `src/data/glosses.fa.json`, keyed by the same id. A new essay
shows its English title on `/fa/` until someone adds its line there.

## Design

- Colours are taken from the essay covers. Light mode uses the paper and ink
  half (`#f5f3ee`, `#0a1512`), dark mode the spruce half (`#0b2a1f`). Lime
  (`#cff868`) only ever appears as the bar under the stem word, the Copy
  button, text selection, and in dark mode the hover underline and focus ring.
- Mona Sans runs from condensed width for display down to normal width for
  reading. Persian is set in Vazirmatn, with its own sizes and line heights and
  no letter-spacing. A small Vazirmatn subset supplies punctuation and digits
  inside Persian lines.
- The page follows the OS theme until you choose one, and the theme is applied
  before the first paint.
- There are no animations. The motion on the page is a 120 ms underline on
  hover and smooth scrolling for the section links, and reduced motion turns
  both off.

Fonts are trimmed by `scripts/fonts/subset.mjs` (instructions at the top of
the file). The social card and touch icon are rendered from
`scripts/og/og.html`.

## Layout

```
src/
  components/    Page.tsx (every section), NotFound.tsx
  copy/          en.ts, fa.ts: every string a visitor reads, punctuation included
  data/          profile.ts (facts), articles.json (archive), glosses.fa.json
  lib/           title splitting, Intl date formatting, image sizes
  entry-server.tsx, client.ts, styles.css
scripts/         prerender, Medium sync, font subsetting, social card source
cv/              LaTeX résumés and their build script (see cv/README.md)
public/          fonts, covers, icons, social card, résumé PDFs and pages
```

© Mohamad Liyaghi
