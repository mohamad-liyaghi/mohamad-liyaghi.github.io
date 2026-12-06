/**
 * Crops the Nano Banana masters (scripts/art/generate.mjs) into the exact
 * shapes the pages use and writes them as WebP at 1x and 2x:
 *
 *   card    28:15  project cards              public/img/projects/<slug>-card-{640,1280}.webp
 *   wide    16:10  featured card, phone hero   public/img/projects/<slug>-wide-{800,1600}.webp
 *   banner  21:9   project page hero          public/img/projects/<slug>-banner-{1200,2400}.webp
 *   stage   7:6    hero stage windows          public/img/projects/<slug>-stage-{760,1520}.webp
 *   band    21:9   developer-tools panels      public/img/tools/<id>-band-{640,1280}.webp
 *
 *   node scripts/art/cut.mjs <masters-dir>
 *
 * Needs sharp, which the site itself does not: `npm i --no-save sharp` first.
 * Every subject is centred by its prompt, so a centred crop frames it; `y`
 * nudges the vertical centre (0 top, 1 bottom) where a subject sits lower,
 * and each cut's `zoom` crops in so small slots show the subject, not the
 * dark margin the prompt asks for.
 */
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const sharp = (await import("sharp")).default;
const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const masters = process.argv[2];
if (!masters) throw new Error("usage: cut.mjs <masters-dir>");

const CUTS = {
  card: { ratio: 28 / 15, widths: [640, 1280], zoom: 1.45 },
  wide: { ratio: 16 / 10, widths: [800, 1600], zoom: 1.12 },
  banner: { ratio: 21 / 9, widths: [1200, 2400], zoom: 1.08 },
  stage: { ratio: 7 / 6, widths: [760, 1520], zoom: 1.15 },
  band: { ratio: 21 / 9, widths: [640, 1280], zoom: 1.3 },
};
const PROJECT = ["card", "wide", "banner"];
const JOBS = [
  { slug: "orchestrator", dir: "projects", cuts: [...PROJECT, "stage"], y: 0.56 },
  { slug: "foodanywhere", dir: "projects", cuts: [...PROJECT, "stage"], y: 0.55, zoom: { card: 1.28 } },
  { slug: "fast-commerce", dir: "projects", cuts: PROJECT, y: 0.47, zoom: { card: 1.22 } },
  { slug: "academymaster", dir: "projects", cuts: PROJECT, y: 0.53 },
  { slug: "tsuna-streaming", dir: "projects", cuts: PROJECT, y: 0.47 },
  { slug: "fastquora", dir: "projects", cuts: PROJECT, y: 0.54, zoom: { card: 1.12 } },
  { slug: "cli", dir: "tools", cuts: ["band"], y: 0.45 },
  { slug: "python", dir: "tools", cuts: ["band"], y: 0.52, zoom: { band: 1.2 } },
  { slug: "node", dir: "tools", cuts: ["band"], y: 0.42, zoom: { band: 1.12 } },
  { slug: "skills", dir: "tools", cuts: ["band"], y: 0.5, zoom: { band: 1.12 } },
];

for (const job of JOBS) {
  const src = join(masters, `${job.slug}.png`);
  const { width: W, height: H } = await sharp(src).metadata();
  const out = join(root, "public/img", job.dir);
  mkdirSync(out, { recursive: true });
  for (const name of job.cuts) {
    const cut = CUTS[name];
    // Largest box of this ratio inside the master, centred (y nudges it).
    let w = W, h = Math.round(W / cut.ratio);
    if (h > H) (h = H), (w = Math.round(H * cut.ratio));
    const zoom = job.zoom?.[name] ?? cut.zoom;
    (w = Math.round(w / zoom)), (h = Math.round(h / zoom));
    const left = Math.max(0, Math.min(W - w, Math.round(W * (job.x ?? 0.5) - w / 2)));
    const top = Math.max(0, Math.min(H - h, Math.round(H * (job.y ?? 0.5) - h / 2)));
    for (const tw of cut.widths) {
      const file = join(out, `${job.slug}-${name}-${tw}.webp`);
      const th = Math.round(tw / cut.ratio);
      await sharp(src)
        .extract({ left, top, width: w, height: h })
        .resize(Math.min(tw, w), Math.min(th, h), { fit: "fill", kernel: "lanczos3" })
        .webp({ quality: 80, effort: 6, smartSubsample: true })
        .toFile(file);
      console.log(`cut: ${file.replace(`${root}/`, "")}`);
    }
  }
}
