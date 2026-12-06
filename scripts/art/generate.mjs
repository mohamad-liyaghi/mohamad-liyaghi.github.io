/**
 * Draws the project art with Nano Banana Pro on fal.ai.
 *
 *   FAL_KEY=… node scripts/art/generate.mjs <out-dir> [slug…] [--res 1K|2K|4K] [--seed n]
 *
 * Every image is the shared style prompt in prompts.json plus that item's
 * subject, so the set reads as one family. Writes <out-dir>/<slug>.png (the
 * untouched master) and <slug>.json (the request and fal's response). The
 * masters stay out of the repo; scripts/art/cut.mjs crops them into the sizes
 * the pages use, under public/img/.
 *
 * Without FAL_KEY in the environment it does nothing. The key is never
 * printed or written anywhere.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const cfg = JSON.parse(readFileSync(join(here, "prompts.json"), "utf8"));
const KEY = process.env.FAL_KEY;
if (!KEY) {
  console.warn("generate: FAL_KEY is not set; nothing to do");
  process.exit(0);
}

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  if (i < 0) return fallback;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const res = flag("--res", "2K");
const seed = flag("--seed", undefined);
const out = args.shift();
if (!out) throw new Error("usage: generate.mjs <out-dir> [slug…] [--res 2K] [--seed n]");
const slugs = args.length ? args : Object.keys(cfg.items);
mkdirSync(resolve(out), { recursive: true });

const headers = { Authorization: `Key ${KEY}`, "Content-Type": "application/json" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run(slug) {
  const subject = cfg.items[slug];
  if (!subject) throw new Error(`no prompt for ${slug}`);
  const input = {
    prompt: `${cfg.style}\n\n${subject}`,
    aspect_ratio: cfg.aspect_ratio,
    resolution: res,
    output_format: "png",
    num_images: 1,
    ...(seed ? { seed: Number(seed) } : {}),
  };
  const sub = await fetch(`https://queue.fal.run/${cfg.model}`, { method: "POST", headers, body: JSON.stringify(input) });
  if (!sub.ok) throw new Error(`${slug}: submit HTTP ${sub.status} ${await sub.text()}`);
  const { status_url, response_url } = await sub.json();
  for (let t = 0; t < 120; t++) {
    await sleep(3000);
    const st = await (await fetch(status_url, { headers })).json();
    if (st.status === "COMPLETED") break;
    if (st.status && !["IN_QUEUE", "IN_PROGRESS"].includes(st.status)) throw new Error(`${slug}: ${JSON.stringify(st)}`);
  }
  const result = await (await fetch(response_url, { headers })).json();
  const url = result.images?.[0]?.url;
  if (!url) throw new Error(`${slug}: no image in ${JSON.stringify(result).slice(0, 300)}`);
  const png = Buffer.from(await (await fetch(url)).arrayBuffer());
  writeFileSync(join(out, `${slug}.png`), png);
  writeFileSync(join(out, `${slug}.json`), JSON.stringify({ model: cfg.model, input, result }, null, 2));
  console.log(`generate: ${slug} → ${join(out, `${slug}.png`)} (${result.images[0].width}×${result.images[0].height})`);
}

const results = await Promise.allSettled(slugs.map(run));
for (const r of results) if (r.status === "rejected") console.error(`generate: ${r.reason.message}`);
process.exitCode = results.some((r) => r.status === "rejected") ? 1 : 0;
