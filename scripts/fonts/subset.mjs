/**
 * One-off font trimming. The outputs are committed; run this again only if
 * the fonts change. The tools are not dependencies of the site:
 *
 *   npm i --no-save subset-font @fontsource-variable/vazirmatn@5.3.0
 *   node scripts/fonts/subset.mjs
 *
 * (or install them anywhere and point FONT_TOOLS at that folder).
 *
 * 1. public/fonts/vazirmatn-punct.woff2: ASCII punctuation, digits and
 *    guillemets from Vazirmatn, so a full stop or a bracket inside a Persian
 *    line is drawn by the Persian face. Latin letters are left out on purpose.
 * 2. public/fonts/mona-sans-latin.woff2: Mona Sans limited to the axes the
 *    site uses (width 75 to 100, weight 400 to 900).
 */
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const tools = process.env.FONT_TOOLS ? resolve(process.env.FONT_TOOLS) : root;
const require = createRequire(join(tools, "package.json"));
const subsetFont = require("subset-font");

const chars = (...ranges) =>
  ranges.map(([a, b = a]) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i)).join("")).join("");

async function run(label, input, output, text, options = {}) {
  const source = readFileSync(input);
  const out = await subsetFont(source, text, { targetFormat: "woff2", ...options });
  writeFileSync(output, out);
  console.log(`${label}: ${(source.length / 1024).toFixed(1)} KB -> ${(out.length / 1024).toFixed(1)} KB`);
}

await run(
  "vazirmatn-punct",
  require.resolve("@fontsource-variable/vazirmatn/files/vazirmatn-latin-wght-normal.woff2"),
  join(root, "public/fonts/vazirmatn-punct.woff2"),
  chars([0x20, 0x40], [0x5b, 0x60], [0x7b, 0x7e], [0xab], [0xbb]),
  // Without this, layout closure drags in alternate digits nobody sees.
  { noLayoutClosure: true },
);

await run(
  "mona-sans-latin",
  join(root, "public/fonts/mona-sans-latin.woff2"),
  join(root, "public/fonts/mona-sans-latin.woff2"),
  chars([0x20, 0x7e], [0xa0, 0xff], [0x131], [0x152, 0x153], [0x2bb, 0x2bc], [0x2c6], [0x2da], [0x2dc], [0x2000, 0x206f], [0x20ac], [0x2122], [0x2191], [0x2193], [0x2212], [0x2215]),
  { variationAxes: { wdth: { min: 75, max: 100 }, wght: { min: 400, max: 900 } } },
);
