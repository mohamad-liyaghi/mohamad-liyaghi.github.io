#!/usr/bin/env node
/*
  Renders every icon and share image the site ships, from mark.js, copy.js,
  og.html and icon.html in this folder:

    public/favicon.svg            the mark cut for 16 px, light/dark aware
    public/favicon.ico            16 (small cut) and 32 (master) px PNGs in one ICO
    public/apple-touch-icon.png   180, near-black full bleed (iOS rounds it)
    public/icon-192.png           rounded tile, transparent corners
    public/icon-512.png           rounded tile, transparent corners
    public/icon-maskable-512.png  full bleed, the butterfly inside the safe circle
    public/site.webmanifest
    public/og/og-<lang>.png       1200×630 share card per language

    node scripts/og/build.mjs             # everything
    node scripts/og/build.mjs og          # only the share cards
    node scripts/og/build.mjs icons       # only the icons and manifest
    OUT=/tmp/x node scripts/og/build.mjs  # write somewhere else to look first

  Needs Google Chrome or Chromium (CHROME=/path/to/chrome if it is not on
  PATH). Node standard library only, no npm packages. Fonts, images and copy
  are all in this folder, so the output only changes when they do.
*/
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(process.env.OUT || join(HERE, "..", "..", "public"));
const only = process.argv[2];

await import("./mark.js");
await import("./copy.js");
const { mark, colors } = globalThis.MARK;
const LANGS = Object.keys(globalThis.OG_COPY);

function findChrome() {
  const candidates = [process.env.CHROME, "google-chrome", "google-chrome-stable", "chromium", "chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].filter(Boolean);
  for (const c of candidates) {
    if (c.includes("/") ? existsSync(c) : (() => { try { execFileSync("which", [c], { stdio: "ignore" }); return true; } catch { return false; } })()) return c;
  }
  throw new Error("Chrome not found; set CHROME=/path/to/chrome");
}
const CHROME = findChrome();

function shoot(page, query, width, height, out) {
  const profile = mkdtempSync(join(tmpdir(), "og-chrome-"));
  try {
    execFileSync(CHROME, [
      "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", "--no-default-browser-check",
      `--user-data-dir=${profile}`, "--allow-file-access-from-files", "--force-device-scale-factor=1",
      `--window-size=${width},${height}`, "--default-background-color=00000000",
      "--virtual-time-budget=8000", "--run-all-compositor-stages-before-draw",
      `--screenshot=${out}`, `${pathToFileURL(join(HERE, page)).href}?${query}`,
    ], { stdio: "ignore", timeout: 90_000 });
  } finally {
    rmSync(profile, { recursive: true, force: true });
  }
  const png = readFileSync(out);
  const w = png.readUInt32BE(16), h = png.readUInt32BE(20);
  if (w !== width || h !== height) throw new Error(`${out}: ${w}×${h}, expected ${width}×${height}`);
  return png;
}

// An ICO holding PNG images (every current browser reads PNG-in-ICO).
function ico(pngs) {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(size >= 256 ? 0 : size, e); head.writeUInt8(size >= 256 ? 0 : size, e + 1);
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(data.length, e + 8); head.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p.data)]);
}

function log(path) {
  const kb = (readFileSync(path).length / 1024).toFixed(1);
  console.log(`${path.replace(OUT + "/", "public/")}  ${kb} KB`);
}

mkdirSync(OUT, { recursive: true });

if (only !== "og") {
  const svg = join(OUT, "favicon.svg");
  writeFileSync(svg, mark({ palette: "auto", drawing: "small" }) + "\n");
  log(svg);

  const tmp = mkdtempSync(join(tmpdir(), "og-icons-"));
  const small = [
    [16, "kind=favicon&palette=tab&drawing=small"],
    [32, "kind=favicon&palette=tab&drawing=master"],
  ].map(([size, query]) => ({ size, data: shoot("icon.html", query, size, size, join(tmp, `${size}.png`)) }));
  writeFileSync(join(OUT, "favicon.ico"), ico(small));
  log(join(OUT, "favicon.ico"));
  rmSync(tmp, { recursive: true, force: true });

  // The butterfly at 60% of a full-bleed tile: its corners stay inside the
  // maskable safe circle (80%) and clear of iOS's rounded corners. The rounded
  // tile can carry a bigger one.
  const icons = [
    ["apple-touch-icon.png", "kind=full&size=0.6", 180],
    ["icon-192.png", "kind=any&size=0.66", 192],
    ["icon-512.png", "kind=any&size=0.66", 512],
    ["icon-maskable-512.png", "kind=full&size=0.6", 512],
  ];
  for (const [name, query, size] of icons) {
    shoot("icon.html", query, size, size, join(OUT, name));
    log(join(OUT, name));
  }

  const manifest = {
    name: "Mohamad Liyaghi",
    short_name: "Mohamad",
    description: "Backend and AI engineer. Projects, open source and weekly articles.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: colors.bg,
    theme_color: colors.bg,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
  writeFileSync(join(OUT, "site.webmanifest"), JSON.stringify(manifest, null, 2) + "\n");
  log(join(OUT, "site.webmanifest"));
}

if (only !== "icons") {
  mkdirSync(join(OUT, "og"), { recursive: true });
  for (const lang of LANGS) {
    const out = join(OUT, "og", `og-${lang}.png`);
    shoot("og.html", `lang=${lang}`, 1200, 630, out);
    log(out);
  }
}
