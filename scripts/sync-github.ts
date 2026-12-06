/**
 * Refreshes src/data/github.json: the contribution calendar shown on the home
 * page (the same total his public GitHub profile shows) and the public repo
 * stats (stars, repositories, followers).
 *
 *   npm run sync:github
 *
 * Needs a token: GITHUB_TOKEN or GH_TOKEN, else `gh auth token`. Like the
 * Medium sync, it never breaks a build: without a token or on any error it
 * leaves the file alone and exits 0. The build itself never fetches.
 */
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LOGIN = "mohamad-liyaghi";
const file = join(dirname(fileURLToPath(import.meta.url)), "../src/data/github.json");

const token =
  process.env.GITHUB_TOKEN ||
  process.env.GH_TOKEN ||
  (() => {
    try {
      return execSync("gh auth token", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    } catch {
      return "";
    }
  })();

const query = `{
  user(login: "${LOGIN}") {
    followers { totalCount }
    contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } }
    repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) { totalCount nodes { stargazerCount } }
  }
}`;

type Day = { date: string; contributionCount: number };
type Answer = {
  data?: {
    user: {
      followers: { totalCount: number };
      contributionsCollection: { contributionCalendar: { totalContributions: number; weeks: { contributionDays: Day[] }[] } };
      repositories: { totalCount: number; nodes: { stargazerCount: number }[] };
    };
  };
};

async function main() {
  if (!token) return console.warn("sync-github: no token, nothing changed");
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { authorization: `bearer ${token}`, "content-type": "application/json", "user-agent": "site-sync" },
    body: JSON.stringify({ query }),
    signal: AbortSignal.timeout(20_000),
  });
  const json = (await res.json()) as Answer;
  const user = json.data?.user;
  if (!res.ok || !user) return console.warn(`sync-github: bad answer (${res.status}), nothing changed`);
  const cal = user.contributionsCollection.contributionCalendar;
  const days = cal.weeks.flatMap((w) => w.contributionDays);
  if (days.length < 360 || !days[0]) return console.warn("sync-github: calendar looks short, nothing changed");
  const next = {
    login: LOGIN,
    total: cal.totalContributions,
    start: days[0].date,
    end: days[days.length - 1]!.date,
    days: days.map((d) => d.contributionCount),
    repos: user.repositories.totalCount,
    stars: user.repositories.nodes.reduce((n, r) => n + r.stargazerCount, 0),
    followers: user.followers.totalCount,
  };
  const old = JSON.parse(readFileSync(file, "utf8")) as typeof next & { fetchedAt: string };
  const { fetchedAt: _, ...rest } = old;
  if (JSON.stringify(rest) === JSON.stringify(next)) return console.log("sync-github: no change");
  writeFileSync(file, `${JSON.stringify({ fetchedAt: new Date().toISOString(), ...next })}\n`);
  console.log(`sync-github: ${next.total} contributions, ${next.stars} stars, ${next.repos} repos`);
}

main().catch((err) => console.warn(`sync-github: ${(err as Error).message}, nothing changed`));
