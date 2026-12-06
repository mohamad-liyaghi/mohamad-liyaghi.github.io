/**
 * His public GitHub year as a wall of windows: one per day, brighter for
 * busier days, switching on column by column when it scrolls into view, with
 * pins on real dates. Data: src/data/github.json (npm run sync:github).
 */
import type { CSSProperties } from "react";
import gh from "../data/github.json";
import { MILESTONES, type MilestoneId } from "../data/profile";
import { ARTICLES, LATEST } from "../lib/articles";
import { dayShort, monthLong, monthName } from "../lib/format";
import { usePage } from "./ctx";

const DAY = 86_400_000;
const t = (ymd: string) => Date.parse(`${ymd}T12:00:00Z`);
const ymd = (ms: number) => new Date(ms).toISOString().slice(0, 10);

const start = t(gh.start);
const offset = new Date(start).getUTCDay(); // empty cells before the first day
const cols = Math.ceil((offset + gh.days.length) / 7);
const max = Math.max(1, ...gh.days);
const level = (n: number) => (n <= 0 ? -1 : Math.min(4, Math.floor((Math.log(n + 1) / Math.log(max + 1)) * 5)));
const pos = (date: string) => {
  const i = Math.round((t(date) - start) / DAY);
  if (i < 0 || i >= gh.days.length) return null;
  return { c: Math.floor((offset + i) / 7), r: (offset + i) % 7 };
};

export const ACTIVE_DAYS = gh.days.filter((n) => n > 0).length;
export const CONTRIBUTIONS = gh.total;

/** Where each pin's label goes, so labels never collide. */
const PLACE: Record<MilestoneId, { top: boolean; h: number; flip: boolean }> = {
  firstArticle: { top: true, h: 52, flip: false },
  sdks: { top: true, h: 73, flip: true },
  cli: { top: false, h: 40, flip: true },
  orchestrator: { top: false, h: 40, flip: true },
  latestArticle: { top: false, h: 80, flip: true },
};

function busiestMonth() {
  const sums = new Map<string, number>();
  gh.days.forEach((n, i) => {
    const m = ymd(start + i * DAY).slice(0, 7);
    sums.set(m, (sums.get(m) ?? 0) + n);
  });
  const [month, total] = [...sums].sort((a, b) => b[1] - a[1])[0]!;
  const first = pos(`${month}-01`) ?? { c: 0 };
  const lastDay = ymd(Date.parse(`${month}-01T12:00:00Z`) + 32 * DAY).slice(0, 7);
  const last = pos(ymd(t(`${lastDay}-01`) - DAY)) ?? { c: cols - 1 };
  return { month, total, c: first.c, n: last.c - first.c + 1 };
}

export function Wall() {
  const { c, m, n, d } = usePage();
  const L = m.locale;
  const pins = [
    ...MILESTONES.map((ms) => ({ id: ms.id, date: ms.date, text: c.activity.milestones[ms.id] as string })),
    { id: "latestArticle" as const, date: LATEST.date, text: c.activity.milestones.latestArticle(n(ARTICLES.length)) },
  ]
    .map((p) => ({ ...p, at: pos(p.date), place: PLACE[p.id] }))
    .filter((p) => p.at);
  const busy = busiestMonth();

  const cells = [];
  for (let k = 0; k < cols * 7; k++) {
    const i = k - offset;
    const col = Math.floor(k / 7);
    if (i < 0 || i >= gh.days.length) {
      cells.push(<i key={k} className="x" />);
      continue;
    }
    const count = gh.days[i]!;
    const date = ymd(start + i * DAY);
    const lv = level(count);
    const pinned = pins.some((p) => p.date === date);
    cells.push(
      <i
        key={k}
        className={[lv >= 0 ? `l${lv}` : "", pinned ? "pinned" : ""].filter(Boolean).join(" ") || undefined}
        style={{ "--c": col } as CSSProperties}
        data-d={c.activity.tip(dayShort(L, date), n(count))}
      />,
    );
  }

  const months: { c: number; label: string }[] = [];
  for (let i = 0; i < gh.days.length; i++) {
    const date = ymd(start + i * DAY);
    if (date.endsWith("-01") || i === 0) {
      const col = Math.floor((offset + i) / 7);
      if (i === 0 && date.slice(8) > "20") continue;
      if (months.length && col - months[months.length - 1]!.c < 3) continue;
      months.push({ c: col, label: monthName(L, date.slice(0, 7)) });
    }
  }

  const Pin = ({ p, k }: { p: (typeof pins)[number]; k: number }) => (
    <div
      className={p.place.flip ? "wpin wpin--r" : "wpin"}
      style={{ "--c": p.at!.c, "--r": p.at!.r, "--h": `${p.place.h}px`, "--k": k } as CSSProperties}
    >
      <span className="pin__l">
        <b>{dayShort(L, p.date)}</b>
        {p.text}
      </span>
    </div>
  );

  return (
    <div className="wall" data-wall data-reveal data-scroll="wall" style={{ "--cols": cols } as CSSProperties}>
      <div className="wall__notes wall__notes--top" aria-hidden="true">
        {pins.filter((p) => p.place.top).map((p, k) => (
          <Pin key={p.id} p={p} k={k} />
        ))}
        <div className="span" style={{ "--c": busy.c, "--n": busy.n } as CSSProperties}>
          <span className="pin__l">
            <b>{monthLong(L, busy.month)}</b>
            {c.activity.busiest(n(busy.total))}
          </span>
        </div>
      </div>
      <div
        className="wall__grid"
        role="img"
        aria-label={c.activity.label(d(gh.start), d(gh.end), n(gh.total), n(ACTIVE_DAYS))}
      >
        {cells}
        <span className="wall__scan" aria-hidden="true" />
      </div>
      <div className="wall__notes wall__notes--bot" aria-hidden="true">
        {pins.filter((p) => !p.place.top).map((p, k) => (
          <Pin key={p.id} p={p} k={k + 2} />
        ))}
      </div>
      <div className="wall__months" aria-hidden="true">
        {months.map((mo) => (
          <span key={mo.c} style={{ "--c": mo.c } as CSSProperties}>
            {mo.label}
          </span>
        ))}
      </div>
      <div className="wall__foot">
        <span>{c.activity.foot}</span>
        <span className="legend" aria-hidden="true">
          {c.activity.less}
          <i className="l0" />
          <i className="l1" />
          <i className="l2" />
          <i className="l3" />
          <i className="l4" />
          {c.activity.more}
        </span>
      </div>
      <ul className="notes">
        {pins
          .slice()
          .sort((a, b) => a.date.localeCompare(b.date))
          .map((p) => (
            <li key={p.id}>
              <b>{dayShort(L, p.date)}</b> {p.text}
            </li>
          ))}
        <li>
          <b>{monthLong(L, busy.month)}</b> {c.activity.busiest(n(busy.total))}
        </li>
      </ul>
      <span data-tip hidden />
    </div>
  );
}
