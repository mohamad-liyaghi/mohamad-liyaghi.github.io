/**
 * The site's address lives in one place, site.config.json. Everything that
 * prints a URL (canonical, hreflang, Open Graph, JSON-LD, sitemap, robots,
 * CNAME) derives it from here, so moving domains is a one-line change.
 */
import config from "../site.config.json";

export const ORIGIN: string = config.origin.replace(/\/+$/, "");
export const HOST: string = new URL(ORIGIN).host;

/** Absolute URL on this site for a root-relative path. */
export const abs = (path: string) => `${ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
