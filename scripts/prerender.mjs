/**
 * Last step of `npm run build`. Takes the shell Vite wrote (dist/index.html,
 * with the hashed script and stylesheet in it), renders every page with the
 * SSR bundle, and writes:
 *
 *   dist/en/index.html   dist/fa/index.html   dist/index.html (= /en/ + redirect)
 *   dist/404.html        dist/sitemap.xml     dist/robots.txt   dist/CNAME
 *
 * The stylesheet is inlined (it is small, and it is the only thing that would
 * block the first paint). Then it checks that no other known domain leaked
 * into the files this repo's site owns, and removes the SSR bundle.
 */
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, ".ssr");

const git = (cmd, fallback) => {
  try {
    return execSync(cmd, { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim() || fallback;
  } catch {
    return fallback;
  }
};

const ssr = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);

const ctx = {
  sha: git("git rev-parse --short HEAD", "dev"),
  year: String(new Date().getFullYear()),
};
// The sitemap's lastmod is the last commit that touched content, not the build.
const lastmod = git("git log -1 --format=%cs -- src public site.config.json index.html", new Date().toISOString().slice(0, 10));

// Inline the stylesheet.
let shell = readFileSync(join(dist, "index.html"), "utf8");
const cssLink = shell.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (!cssLink) throw new Error("prerender: no stylesheet link in dist/index.html");
const css = readFileSync(join(dist, cssLink[1]), "utf8").trim();
shell = shell.replace(cssLink[0], () => `<style>${css}</style>`);
rmSync(join(dist, cssLink[1]));

const pages = [
  ["en", "en/index.html"],
  ["fa", "fa/index.html"],
  ["root", "index.html"],
  ["404", "404.html"],
];
for (const [page, file] of pages) {
  const html = ssr.renderDocument(page, shell, ctx);
  const left = html.match(/data-ssr-attrs|<!--app-(head|body)-->/);
  if (left) throw new Error(`prerender: ${file} still has ${left[0]}`);
  mkdirSync(dirname(join(dist, file)), { recursive: true });
  writeFileSync(join(dist, file), html);
}

writeFileSync(join(dist, "sitemap.xml"), ssr.sitemapXml(lastmod));
writeFileSync(join(dist, "robots.txt"), ssr.robotsTxt());
writeFileSync(join(dist, "CNAME"), `${ssr.HOST}\n`);

// Pages this repo copies verbatim from public/ may use tokens for the domain.
for (const file of ["cv.html", "cv-fa.html"]) {
  const path = join(dist, file);
  if (!existsSync(path)) continue;
  const html = readFileSync(path, "utf8");
  if (html.includes("__SITE_")) {
    writeFileSync(path, html.replaceAll("__SITE_ORIGIN__", ssr.ORIGIN).replaceAll("__SITE_HOST__", ssr.HOST));
  }
}

// No other known domain may appear in what the site build owns. The résumés
// are built elsewhere (cv/), so they only get a warning.
const KNOWN = ["mohamad-liyaghi.ir", "elmohamad.dev"].filter((h) => h !== ssr.HOST);
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const textual = /\.(html|xml|txt|js|css|json|svg|webmanifest)$|CNAME$/;
for (const file of walk(dist).filter((f) => textual.test(f))) {
  const text = readFileSync(file, "utf8");
  const hit = KNOWN.find((h) => text.includes(h));
  if (!hit) continue;
  const rel = relative(dist, file);
  if (/^cv(-fa)?\.html$/.test(rel)) console.warn(`prerender: ${rel} mentions ${hit}, not ${ssr.HOST} (owned by cv/)`);
  else throw new Error(`prerender: ${rel} mentions ${hit}, but site.config.json says ${ssr.HOST}`);
}

rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: ${pages.length} pages for ${ssr.ORIGIN} (build ${ctx.sha}, content ${lastmod})`);
