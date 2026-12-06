#!/usr/bin/env bash
# Build both résumés and drop the PDFs where the site serves them.
#
#   ./cv/build.sh            # build both
#   ./cv/build.sh en         # build one
#
# Needs XeLaTeX with bidi/xepersian (Debian: texlive-xetex texlive-lang-arabic
# texlive-latex-extra). Fonts are vendored in cv/fonts, so the build does not
# depend on what happens to be installed on the machine. No TeX here? See
# cv/README.md for the one-off Docker command.
#
# After building, the PDFs are checked with check_pdf.py when Python and its
# three PDF libraries are available, and the page fill is printed either way
# so an overflow is visible.

set -euo pipefail
cd "$(dirname "$0")"

OUT=../public
declare -A PDF=( [en]=Mohamad_Liyaghi_CV.pdf [fa]=Mohamad_Liyaghi_CV_FA.pdf )

build () {
  local lang=$1
  echo "→ cv-$lang.tex"
  # Twice: hyperref needs a second pass to settle its bookmarks.
  for _ in 1 2; do
    if ! xelatex -interaction=nonstopmode -halt-on-error "cv-$lang.tex" > /dev/null; then
      grep -A3 '^!' "cv-$lang.log" >&2 || true
      exit 1
    fi
  done
  # One page, or nothing: a second page means the copy needs cutting.
  local pages
  pages=$(grep -oE 'Output written on .*\(([0-9]+) page' "cv-$lang.log" | grep -oE '[0-9]+ page' | grep -oE '[0-9]+')
  if [ "$pages" != "1" ]; then
    echo "  ✗ cv-$lang.pdf has $pages pages; cut copy (see cv/README.md)" >&2
    exit 1
  fi
  mkdir -p "$OUT"
  mv "cv-$lang.pdf" "$OUT/${PDF[$lang]}"
  echo "  → $OUT/${PDF[$lang]}  ($(du -h "$OUT/${PDF[$lang]}" | cut -f1))"
}

check () {
  local lang=$1 pdf=$OUT/${PDF[$1]}
  if command -v python3 > /dev/null && python3 -c 'import pymupdf, pypdfium2, pdfminer' 2> /dev/null; then
    local report rc=0
    report=$(python3 check_pdf.py "$lang" "$pdf") || rc=$?
    grep -v '^ok' <<< "$report" | sed 's/^/  /'
    if [ $rc -eq 0 ]; then echo "  ✓ check_pdf.py $lang passed"; else echo "  ✗ check_pdf.py $lang failed" >&2; return 1; fi
  else
    echo "  (skipped check_pdf.py: pip install pymupdf pypdfium2 pdfminer.six)"
  fi
}

langs=("$@")
[ ${#langs[@]} -eq 0 ] && langs=(en fa)
status=0
for lang in "${langs[@]}"; do
  build "$lang"
  check "$lang" || status=1
done

rm -f ./*.aux ./*.log ./*.out
echo "done."
exit $status
