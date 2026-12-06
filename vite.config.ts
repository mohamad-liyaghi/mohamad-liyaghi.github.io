import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Development only: serve every page through the same renderDocument() the
 * production prerender uses, so the dev page is the shipped HTML (plus Vite's
 * client). Production pages are written by scripts/prerender.mjs after
 * `vite build`.
 */
/** The footer's build id in development: the checked-out commit, marked as a dev build. */
function devSha(): string {
  try {
    return `${execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim()}-dev`;
  } catch {
    return "dev";
  }
}

function devPages(): Plugin {
  return {
    name: "dev-pages",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url ?? "/").split("?")[0] ?? "/";
        if (req.method !== "GET" || /\.[a-z0-9]+$/i.test(path) && path !== "/404.html") return next();
        if (path.startsWith("/@") || path.startsWith("/src/") || path.startsWith("/node_modules/")) return next();
        if (!path.endsWith("/") && path !== "/404.html") {
          res.statusCode = 301;
          res.setHeader("location", `${path}/`);
          return res.end();
        }
        try {
          const shell = await server.transformIndexHtml(path, readFileSync(resolve(import.meta.dirname, "index.html"), "utf8"));
          const mod = (await server.ssrLoadModule("/src/entry-server.tsx")) as typeof import("./src/entry-server");
          const routes = (await server.ssrLoadModule("/src/routes.ts")) as typeof import("./src/routes");
          const hit = path === "/" ? "root" : routes.parsePath(path);
          const build = { sha: devSha(), year: String(new Date().getFullYear()) };
          res.setHeader("content-type", "text/html; charset=utf-8");
          if (!hit) res.statusCode = 404;
          res.end(mod.renderDocument(hit ?? "404", shell, build));
        } catch (err) {
          server.ssrFixStacktrace(err as Error);
          next(err);
        }
      });
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [tailwindcss(), devPages()],
  build: isSsrBuild
    ? { target: "node22", copyPublicDir: false, emptyOutDir: true }
    : { target: "es2022", cssMinify: "lightningcss", modulePreload: false },
}));
