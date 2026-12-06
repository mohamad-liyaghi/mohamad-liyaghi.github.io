/**
 * The only script the browser loads. The pages are complete static HTML;
 * this adds the motion and the few interactive bits on top, with no library:
 *
 *  - theme button, language menu (remembers the choice), mobile menu, copy
 *  - word-split headings, reveal-on-enter, staggers, count-up numbers
 *  - scroll-linked progress (--p) for the hero, timeline and pinned scene
 *  - contribution wall tooltips and idle flicker; filters on index pages
 *
 * Under prefers-reduced-motion everything lands in its final state at once.
 * Only transform, opacity and clip-path animate.
 */
import "./styles.css";
import { LANG_META, isLang } from "./i18n";

const doc = document;
const root = doc.documentElement;
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (RM) root.classList.add("rm");
const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = doc) => Array.from(c.querySelectorAll<T>(s) as NodeListOf<T>);
const lang = root.lang;
const locale = isLang(lang) ? LANG_META[lang].locale : "en-US";

const store = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* private mode: the choice lasts for this page only */
    }
  },
};

/* 1. Theme ---------------------------------------------------------------- */
$("[data-theme-toggle]").forEach((b) => {
  const sync = () => {
    const light = root.dataset.theme === "light";
    b.setAttribute("aria-label", (light ? b.dataset.toDark : b.dataset.toLight) ?? "");
    doc.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#f5f6fa" : "#07080c");
  };
  sync();
  b.addEventListener("click", () => {
    root.classList.add("theming");
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    store.set("theme", root.dataset.theme);
    sync();
    setTimeout(() => root.classList.remove("theming"), 450);
  });
});

/* 2. Split headings into word masks. The sentence stays readable to
      assistive tech through aria-label on the heading. ---------------------- */
$("[data-split]").forEach((el) => {
  let i = 0;
  el.setAttribute("aria-label", (el.textContent ?? "").replace(/\s+/g, " ").trim());
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const frag = doc.createDocumentFragment();
        (n.textContent ?? "").split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return void frag.appendChild(doc.createTextNode(" "));
          const w = doc.createElement("span");
          w.className = "w";
          w.setAttribute("aria-hidden", "true");
          const wi = doc.createElement("span");
          wi.className = "wi";
          wi.style.setProperty("--i", String(i++));
          wi.textContent = part;
          w.appendChild(wi);
          frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      } else if (n instanceof HTMLElement && n.tagName !== "BR") walk(n);
    });
  };
  walk(el);
});

/* 3. Stagger: children of [data-stagger] get --i for CSS delays. ----------- */
$("[data-stagger]").forEach((g) => Array.from(g.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i % 8))));

/* 4. Count up, on first view. --------------------------------------------- */
const fmt = new Intl.NumberFormat(locale);
function count(el: HTMLElement & { _done?: boolean }) {
  if (el._done) return;
  el._done = true;
  const to = parseFloat(el.dataset.count ?? "0");
  if (RM) return void (el.textContent = fmt.format(to));
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / 1400);
    el.textContent = fmt.format(Math.round(to * (1 - Math.pow(1 - k, 4))));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* 5. Reveal on enter, once, when 12% inside the viewport. ------------------ */
const seen = (el: HTMLElement) => {
  el.classList.add("in");
  $("[data-count]", el).concat(el.hasAttribute("data-count") ? [el] : []).forEach(count);
};
const REVEAL = "[data-reveal],[data-split],[data-count]";
if ("IntersectionObserver" in window && !RM) {
  // A clip-path reveal hides its own box from the observer, so watch its parent
  // (data-reveal="clip", and ledes, which unveil behind a clip-path mask).
  const watch = new Map<Element, HTMLElement[]>();
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        (watch.get(e.target) ?? []).forEach(seen);
        io.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
  );
  $(REVEAL).forEach((el) => {
    if (el.closest("[data-hero]")) return;
    const t = /^clip/.test(el.dataset.reveal ?? "") || el.classList.contains("lede") ? el.parentElement! : el;
    if (!watch.has(t)) watch.set(t, []);
    watch.get(t)!.push(el);
    io.observe(t);
  });
} else $(REVEAL).forEach(seen);

// The hero waits for fonts so the masks never show a fallback face.
let went = false;
const go = () => {
  if (went) return;
  went = true;
  root.classList.add("ready");
  $("[data-hero] [data-reveal],[data-hero] [data-split],[data-hero] [data-count],[data-hero][data-split]").forEach(seen);
};
if (doc.fonts?.ready) {
  void doc.fonts.ready.then(go);
  setTimeout(go, 1200);
} else go();

/* 6. Scroll-linked progress: each [data-scroll] gets --p in 0..1, smoothed
      with a lerp in one rAF loop; CSS does the rest.
      enter: 0 when its top meets the viewport bottom, 1 at the 35% line
      leave: 0 at rest, 1 when it has scrolled out at the top
      pin:   for a tall track with a sticky child, 0 at its top, 1 at its end
      wall:  the contribution wall lights up column by column as it rises from
             90% to 35% of the viewport (scrubbed, so scrolling back dims it)
      px:    parallax, 0 as it enters at the bottom, 1 as it leaves at the top
   The page-progress line in the nav runs on a CSS scroll(root) timeline where
   there is one, with --sp on <html> as the fallback. */
type Track = { el: HTMLElement; mode: string; p: number; t: number; steps: number; on: number };
const track = (el: HTMLElement, mode: string): Track => ({ el, mode, p: 0, t: 0, steps: Number(el.dataset.steps) || 0, on: -1 });
const tracks: Track[] = $("[data-scroll]").map((el) => track(el, el.dataset.scroll ?? ""));
// Parallax runs here, not on view() timelines: the art sits in overflow-hidden
// cards, which are scroll containers and would pin a view() timeline to them.
if (!RM) $("[data-px]").forEach((el) => tracks.push(track(el, "px")));
const TIMELINES = typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()");
function measure() {
  const vh = innerHeight;
  for (const k of tracks) {
    const r = k.el.getBoundingClientRect();
    let t: number;
    if (k.mode === "enter") t = (vh - r.top) / (vh * 0.65);
    else if (k.mode === "leave") t = -r.top / Math.max(1, r.height);
    else if (k.mode === "wall") t = (vh * 0.9 - r.top) / (vh * 0.55);
    else if (k.mode === "px") t = (vh - r.top) / (vh + r.height);
    else t = -r.top / Math.max(1, r.height - vh);
    k.t = Math.max(0, Math.min(1, t));
    if (RM && k.mode !== "pin") k.t = k.mode === "leave" ? 0 : 1;
  }
}
let sp = -1;
function progress() {
  if (TIMELINES) return;
  const v = Math.round((scrollY / Math.max(1, root.scrollHeight - innerHeight)) * 1000) / 1000;
  if (v !== sp) root.style.setProperty("--sp", String((sp = v)));
}
function paint(force = false) {
  let moving = false;
  for (const k of tracks) {
    const d = k.t - k.p;
    if (RM || force) k.p = k.t;
    else if (Math.abs(d) > 0.0005) {
      k.p += d * 0.14;
      moving = true;
    } else k.p = k.t;
    const v = k.p.toFixed(4);
    if (v !== k.el.style.getPropertyValue("--p")) k.el.style.setProperty("--p", v);
    if (k.steps) {
      const idx = Math.min(k.steps - 1, Math.floor(k.t * k.steps));
      if (idx !== k.on) {
        k.on = idx;
        $("[data-step]", k.el).forEach((s) => s.classList.toggle("on", Number(s.dataset.step) === idx));
      }
    }
  }
  return moving;
}
let raf = 0;
const loop = () => {
  raf = 0;
  progress();
  if (paint()) raf = requestAnimationFrame(loop);
};
// At the very end of the page nothing can cross the 12% line any more.
const atEnd = () => {
  if (innerHeight + scrollY >= root.scrollHeight - 8) $("[data-reveal]:not(.in),[data-split]:not(.in)").forEach(seen);
};
const onScroll = () => {
  measure();
  if (!raf) raf = requestAnimationFrame(loop);
  root.classList.toggle("scrolled", scrollY > 24);
  atEnd();
};
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll, { passive: true });
measure();
paint(true);
progress();
$("[data-step-go]").forEach((b) =>
  b.addEventListener("click", () => {
    const tr = b.closest<HTMLElement>('[data-scroll="pin"]');
    if (!tr) return;
    const n = Number(tr.dataset.steps), i = Number(b.dataset.stepGo);
    if (getComputedStyle(tr.querySelector(".pin__sticky")!).position !== "sticky") return;
    const top = tr.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (tr.offsetHeight - innerHeight) * ((i + 0.5) / n), behavior: RM ? "auto" : "smooth" });
  }),
);

/* 7. Language menu: a disclosure of real links; arrows, Home/End, Escape and
      outside click work, and focus returns to the button on close. ---------- */
$("[data-lang]").forEach((box) => {
  const btn = box.querySelector("button")!;
  const items = $<HTMLAnchorElement>("a", box);
  const set = (open: boolean) => {
    btn.setAttribute("aria-expanded", String(open));
    box.classList.toggle("open", open);
  };
  btn.addEventListener("click", () => {
    const o = btn.getAttribute("aria-expanded") !== "true";
    set(o);
    if (o) setTimeout(() => (box.querySelector<HTMLElement>("[aria-current]") ?? items[0])?.focus(), 40);
  });
  box.addEventListener("keydown", (e) => {
    const i = items.indexOf(doc.activeElement as HTMLAnchorElement);
    const focus = (k: number) => items[(k + items.length) % items.length]?.focus();
    if (e.key === "Escape") {
      set(false);
      btn.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      set(true);
      focus(i + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      set(true);
      focus(i - 1);
    } else if (e.key === "Home" && i >= 0) {
      e.preventDefault();
      focus(0);
    } else if (e.key === "End" && i >= 0) {
      e.preventDefault();
      focus(items.length - 1);
    }
  });
  doc.addEventListener("click", (e) => {
    if (!box.contains(e.target as Node)) set(false);
  });
  box.addEventListener("focusout", (e) => {
    if (e.relatedTarget && !box.contains(e.relatedTarget as Node)) set(false);
  });
});
doc.addEventListener("click", (e) => {
  const l = (e.target as Element | null)?.closest<HTMLElement>("[data-setlang]")?.dataset.setlang;
  if (l) store.set("lang", l);
});

/* Mobile menu (a <details>, so it works without JS): close on outside click and Escape. */
$<HTMLDetailsElement>("details.mnav").forEach((d) => {
  doc.addEventListener("click", (e) => {
    if (d.open && !d.contains(e.target as Node)) d.open = false;
  });
  d.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && d.open) {
      d.open = false;
      d.querySelector("summary")?.focus();
    }
  });
});

/* 8. Copy the email address. ---------------------------------------------- */
$("[data-copy]").forEach((b) =>
  b.addEventListener("click", async () => {
    const label = b.querySelector("[data-copy-label]");
    const status = b.parentElement?.querySelector<HTMLElement>("[data-copy-status]");
    const old = label?.textContent ?? "";
    try {
      await Promise.race([navigator.clipboard.writeText(b.dataset.copy ?? ""), new Promise((_, no) => setTimeout(() => no(new Error("timeout")), 1000))]);
      if (label) label.textContent = b.dataset.done ?? "";
      if (status) status.textContent = status.dataset.msg ?? "";
      b.classList.add("copied");
      setTimeout(() => {
        if (label) label.textContent = old;
        if (status) status.textContent = "";
        b.classList.remove("copied");
      }, 1800);
    } catch {
      const a = b.parentElement?.querySelector("[data-email]");
      if (!a) return;
      const range = doc.createRange();
      range.selectNodeContents(a);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range);
    }
  }),
);

/* 9. Contribution wall: tooltips, and a few windows flicker while it is on screen. */
$("[data-wall]").forEach((wall) => {
  const tip = wall.querySelector<HTMLElement>("[data-tip]");
  const grid = wall.querySelector<HTMLElement>(".wall__grid");
  if (!tip || !grid) return;
  grid.addEventListener("pointermove", (e) => {
    const c = (e.target as Element).closest<HTMLElement>("[data-d]");
    if (!c) return void (tip.hidden = true);
    const r = wall.getBoundingClientRect(), cr = c.getBoundingClientRect();
    tip.hidden = false;
    tip.textContent = c.dataset.d ?? "";
    tip.style.left = `${cr.left - r.left + cr.width / 2}px`;
    tip.style.top = `${cr.top - r.top}px`;
  });
  grid.addEventListener("pointerleave", () => (tip.hidden = true));
  if (RM) return;
  const cells = $("i[data-d]", grid);
  let visible = false;
  new IntersectionObserver((es) => (visible = es[0]?.isIntersecting ?? false)).observe(grid);
  setInterval(() => {
    if (!visible || doc.hidden || !wall.classList.contains("in")) return;
    for (let k = 0; k < 3; k++) {
      const c = cells[(Math.random() * cells.length) | 0];
      if (!c) continue;
      c.classList.add("blink");
      setTimeout(() => c.classList.remove("blink"), 950);
    }
  }, 700);
});

/* 10. Filters on the index pages (without JS every item shows). ------------ */
$("[data-filter]").forEach((group) => {
  const list = doc.querySelector<HTMLElement>(`[data-filtered="${group.dataset.filter}"]`);
  if (!list) return;
  const buttons = $<HTMLButtonElement>("button[data-f]", group);
  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      const f = b.dataset.f;
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const items = [...$(`[data-filter-item="${group.dataset.filter}"]`), ...$("[data-kind]", list)];
      items.forEach((item) => {
        const show = f === "all" || item.dataset.kind === f;
        item.hidden = !show;
        if (show && !RM) {
          item.classList.remove("pop");
          void item.offsetWidth;
          item.classList.add("pop");
        }
      });
    }),
  );
});
