# Résumé

`cv-en.tex` and `cv-fa.tex` are the source of truth. The PDFs are built from
them; the HTML pages mirror them by hand, except for the generated blocks.

| Language | Source | PDF | HTML |
| --- | --- | --- | --- |
| English | `cv-en.tex` | `public/Mohamad_Liyaghi_CV.pdf` | `public/cv.html` |
| فارسی | `cv-fa.tex` | `public/Mohamad_Liyaghi_CV_FA.pdf` | `public/cv-fa.html` |

Each is one A4 page, single column, 14 mm margins, real text and real links,
standard headings (Summary, Experience, Projects, Articles, Skills, Education).

## Build

```bash
./cv/build.sh          # both languages
./cv/build.sh en       # just one
```

`build.sh` runs XeLaTeX twice, refuses a PDF with more than one page, moves the
PDFs into `public/`, and runs `check_pdf.py` on them when Python has the three
PDF libraries (`pip install pymupdf pypdfium2 pdfminer.six`).

Needs XeLaTeX with bidi/xepersian. On Debian or Ubuntu:

```bash
apt-get install texlive-xetex texlive-latex-extra texlive-lang-arabic
```

No TeX on the machine? The official TeX Live image works and leaves nothing
behind but the PDFs (run from the repository root):

```bash
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/work -w /work \
  texlive/texlive:latest bash cv/build.sh
```

Fonts are vendored in `fonts/` (Archivo, JetBrains Mono, Vazirmatn, all SIL
Open Font License), so a build does not depend on what is installed.

## Check

```bash
python3 cv/check_pdf.py en public/Mohamad_Liyaghi_CV.pdf
python3 cv/check_pdf.py fa public/Mohamad_Liyaghi_CV_FA.pdf
```

It reads each PDF with three extractors (pdfium, PyMuPDF, pdfminer), because a
résumé parser can sit on any of them, and fails on: more than one page, not
A4, missing metadata, a heading that does not come out as a plain word, a
missing contact link, fewer than four article links, a link box spanning a
whole line, and, in Persian, lost half-spaces or presentation-form letters in
pdfium. PyMuPDF and pdfminer do not reorder right-to-left text, so their
Persian rows print as `warn`. Its last line says how far the text ends above
the bottom edge; aim for 14 to 20 mm.

## Generated blocks: do not edit by hand

`scripts/refresh-cv.ts` (`npm run cv:refresh`) rewrites three things in all four
files:

| What | Markers (`.tex`) | Markers (`.html`) | Source |
| --- | --- | --- | --- |
| The four newest posts | `% ARTICLES:START` / `% ARTICLES:END` | `<!-- ARTICLES:START -->` / `<!-- ARTICLES:END -->` | `src/data/articles.json` |
| Stars and repositories | `% STATS:START` / `% STATS:END` | `<!-- STATS:START -->` / `<!-- STATS:END -->` | GitHub API (non-fork repos) |
| The site's host | anywhere | anywhere | `site.config.json` → `origin` |

```bash
npm run articles                                    # sync the archive from Medium, then this
npm run cv:refresh                                  # archive on disk, GitHub over the network
npm run cv:refresh -- --archive other/articles.json # another archive file
npm run cv:refresh -- --repos path/to/repos.json    # a saved GitHub answer
npm run cv:refresh -- --check                       # exit 1 if a file is out of date
```

The posts come from the site's archive, never from Medium directly: only
`scripts/sync-medium.ts` reads the feed, so the site and both résumés cannot
disagree about which articles are newest.

In `.tex` a marker must be a line of its own. The script fails, and writes
nothing, if a marker pair is missing or doubled. If the archive yields fewer
than four usable posts it leaves the articles alone and exits 0; the same
for the stats when GitHub fails. Running it twice changes nothing.

Titles come from the feed and are untrusted: a post is used only if its link matches
`https://medium.com/@el_mohamad/<slug>`; titles lose emoji and control
characters, are cut at the first `": "` when longer than 72 characters, and are
escaped for TeX and HTML. A title in Arabic script is skipped (the English fonts
have no Arabic glyphs). English dates read `Dec 5, 2026`; Persian dates are
Solar Hijri with Persian digits, `۱۴ آذر ۱۴۰۵`.

After a change that touches a `.tex`, rebuild the PDFs and run the checker.

## How articles stay current

Every Monday at 06:00 UTC the site's `.github/workflows/articles.yml` runs
`npm run articles`. When a new article (or a new star count) changes a `.tex`,
it rebuilds both PDFs in the `texlive/texlive:latest` image with `build.sh`,
then checks them with `pdfinfo`, `pdftotext` and `check_pdf.py`: one page
each, the newest title in the text layer. A PDF that grew a page fails the job
before anything is committed; cut copy as in "Page budget" below and run it
again from the Actions tab. Otherwise the job commits the four files and both
PDFs as Mohamad Liyaghi <liaghimohamad69@gmail.com>, pushes to `main` and
deploys.

## Changing the domain

The host lives in one place per file: `\newcommand{\sitehost}{…}` at the top of
each `.tex`, and the absolute URLs in the HTML heads. Do not edit them by hand.
Set the new address in `site.config.json` (`{ "origin": "https://…" }`, the
same constant the site build reads), make sure the host is in `KNOWN_HOSTS` in
`scripts/refresh-cv.ts`, run `npm run cv:refresh`, then `./cv/build.sh`. Every known host that is not the
current one is replaced in all four files.

## The Persian file

`xepersian` must be the **last** package loaded, since it pulls in `bidi`.

- `\lr{…}` wraps every Latin run (technology names, URLs) so it reads left to
  right inside Persian text; `\lrmeta{…}` is the same in the monospaced face.
- The display font is declared with `Script=Arabic`. Without it, `fontspec`
  skips Arabic shaping and the letters do not join.
- Half-spaces (ZWNJ) are made active in the preamble and set as Vazirmatn's
  own zero-width ZWNJ glyph. Without that, the shaper swaps each one for a
  space glyph and the PDF's text says «نرم افزار» instead of «نرم‌افزار».
  `\XeTeXgenerateactualtext` is deliberately off here: XeTeX writes the
  ActualText of right-to-left words backwards. LuaLaTeX with babel was tried as
  well and extracted worse in pdfium.
- Dates use the Solar Hijri calendar and «تا» for ranges, not a dash.

## The HTML pages

`public/cv.html` and `public/cv-fa.html` carry the same copy as the `.tex`,
word for word, and use the same faces from `public/cv-fonts/` (subsets of the
TTFs here), so they do not depend on the site's own fonts. They print to one A4
page each (`@media print`); check with

```bash
google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=out.pdf http://localhost:4173/cv.html
```

The contact block sits inside `<!--email_off-->…<!--/email_off-->` so
Cloudflare does not replace the address with a script. In the Persian page every
Latin run is in a `<bdi>` (or an element with `dir="ltr"`), so digits and
punctuation cannot jump sides.

## Page budget

If an edit pushes a page past one, cut in this order and stop as soon as it
fits: the second sentence of the web-orchestrator entry, then the FastQuora
entry, then the freelance tech line. Never go below 9 pt type or 12 mm margins,
and never drop a post from the generated list.

## What goes in

The employer's name, public product description, title and dates, and public
work under his own name. Nothing about how any employer's product is built.
