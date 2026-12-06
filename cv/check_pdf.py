#!/usr/bin/env python3
"""Acceptance check for the résumé PDFs. Run with:

    uv run --with pymupdf --with pypdfium2 --with pdfminer.six python cv/check_pdf.py en public/Mohamad_Liyaghi_CV.pdf
    uv run --with pymupdf --with pypdfium2 --with pdfminer.six python cv/check_pdf.py fa public/Mohamad_Liyaghi_CV_FA.pdf

(or plain python3 after: pip install pymupdf pypdfium2 pdfminer.six)

Exits 1 on any FAIL. Three extractors on purpose: an ATS can sit on any of them.
For Persian the hard gate is pdfium (what Chrome and many parsers use); PyMuPDF and
pdfminer do not reorder right-to-left text or honour /ActualText reliably, so their
Persian rows are printed as "warn" and must be reported, not hidden.
"""
import io, sys, unicodedata
import pymupdf, pypdfium2
from pdfminer.high_level import extract_text

lang, path = sys.argv[1], sys.argv[2]
fails = []
def need(cond, msg, hard=True):
    print(("ok   " if cond else ("FAIL " if hard else "warn ")) + msg)
    if not cond and hard: fails.append(msg)

doc = pymupdf.open(path)
need(doc.page_count == 1, f"one page (got {doc.page_count})")
page = doc[0]
need(abs(page.rect.width - 595.28) < 1 and abs(page.rect.height - 841.89) < 1, "A4")
need(all(f[1] != "n/a" for f in page.get_fonts(full=True)), "all fonts embedded")
need(len(page.get_images()) == 0, "no text hidden in images")
meta = doc.metadata
need(bool(meta.get("title")) and bool(meta.get("author")), f"PDF title and author set ({meta.get('title')!r}, {meta.get('author')!r})")
uris = [l.get("uri", "") for l in page.get_links()]
for must in ["mailto:liaghimohamad69@gmail.com", "github.com/mohamad-liyaghi", "linkedin.com/in/mohamad-liyaghi", "medium.com/@el_mohamad"]:
    need(any(must in u for u in uris), f"clickable link: {must}")
need(sum("medium.com/@el_mohamad/" in u for u in uris) >= 4, "at least 4 article links")
need(all(l["from"].width < 400 for l in page.get_links()), "no link rectangle spans the whole line")

texts = {
    "pymupdf": page.get_text("text"),
    "pdfium": "\n".join(p.get_textpage().get_text_range() for p in pypdfium2.PdfDocument(path)),
    "pdfminer": extract_text(path),
}
EN = ["Mohamad Liyaghi", "Summary", "Experience", "Projects", "Articles", "Skills", "Education", "Zebracat", "liaghimohamad69@gmail.com"]
FA = ["محمد لیاقی", "خلاصه", "سوابق کاری", "پروژه‌های متن‌باز", "مقاله‌ها", "مهارت‌ها", "تحصیلات", "نرم‌افزار", "Zebracat", "liaghimohamad69@gmail.com"]
for name, raw in texts.items():
    t = unicodedata.normalize("NFKC", raw)
    if lang == "en":
        low = t.lower()
        for w in EN:
            need(w.lower() in low, f"{name}: finds {w!r}")
        need("s u m m a r y" not in low and "e x p e r" not in low, f"{name}: headings are not letter-spaced into single letters")
    else:
        # pdfminer returns RTL lines in visual order; accept either direction for it, never for the other two.
        for w in FA:
            ok = w in t or (name == "pdfminer" and w[::-1] in t)
            need(ok, f"{name}: finds {w!r}", hard=(name == "pdfium" or w.isascii()))
        if name != "pdfminer":
            need(sum(1 for c in raw if 0xFB50 <= ord(c) <= 0xFEFF) == 0, f"{name}: no Arabic presentation forms in the text layer", hard=(name == "pdfium"))
            need(chr(0x200C) in raw, f"{name}: half-spaces (ZWNJ) survive extraction", hard=(name == "pdfium"))
# Page fill: how far the last line sits above the bottom edge (aim: 14 to 20 mm,
# with 14 mm margins). Printed, not gated.
bottom = max(b[3] for b in page.get_text("blocks"))
print(f"info last line ends {(page.rect.height - bottom) / 72 * 25.4:.1f} mm above the bottom edge")
sys.exit(1 if fails else 0)
