import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Development only: serve /, /en/, /fa/ and /404.html through the same
 * renderDocument() the production prerender uses, so the dev page is the
 * shipped HTML (plus Vite's client). Production pages are written by
 * scripts/prerender.mjs after `vite build`.
 */
function devPages(): Plugin {
  const routes: Record<string, "en" | "fa" | "root" | "404"> = {
    "/": "root",
    "/en/": "en",
    "/fa/": "fa",
    "/404.html": "404",
  };
  return {
    name: "dev-pages",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url ?? "/").split("?")[0] ?? "/";
        const page = routes[path] ?? (path === "/en" || path === "/fa" ? undefined : null);
        if (page === undefined) {
          res.statusCode = 301;
          res.setHeader("location", `${path}/`);
          return res.end();
        }
        if (page === null || req.method !== "GET") return next();
        try {
          const shell = await server.transformIndexHtml(path, readFileSync(resolve(import.meta.dirname, "index.html"), "utf8"));
          const mod = (await server.ssrLoadModule("/src/entry-server.tsx")) as typeof import("./src/entry-server");
          res.setHeader("content-type", "text/html; charset=utf-8");
          res.end(mod.renderDocument(page, shell, { sha: "dev", year: String(new Date().getFullYear()) }));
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
