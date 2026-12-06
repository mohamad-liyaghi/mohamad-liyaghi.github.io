/**
 * Downloads the self-hosted font subsets into public/fonts/:
 *
 *   node scripts/fonts/fetch.mjs
 *
 * Google Fonts already splits each family by script with a unicode-range, so
 * a page only downloads the scripts it uses: Latin everywhere, Latin Extended
 * for Turkish, Cyrillic for Russian, Arabic for Persian and Arabic. The
 * @font-face rules in src/styles.css carry the same ranges.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "../../public/fonts");
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const WANT = {
  Geist: { latin: "geist-latin", "latin-ext": "geist-latin-ext", cyrillic: "geist-cyrillic" },
  "Geist Mono": { latin: "geist-mono-latin", "latin-ext": "geist-mono-latin-ext", cyrillic: "geist-mono-cyrillic" },
  Vazirmatn: { arabic: "vazirmatn-arabic" },
};

for (const [family, subsets] of Object.entries(WANT)) {
  const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@100..900&display=swap`;
  const css = await (await fetch(url, { headers: { "user-agent": UA } })).text();
  for (const [, subset, block] of css.matchAll(/\/\* (\S+) \*\/\s*(@font-face \{[^}]+\})/g)) {
    const name = subsets[subset];
    if (!name) continue;
    const src = block.match(/url\((\S+?)\)/)[1];
    writeFileSync(join(out, `${name}.woff2`), Buffer.from(await (await fetch(src)).arrayBuffer()));
    console.log(`${name}.woff2  ${block.match(/unicode-range: ([^;]+);/)[1]}`);
  }
}
