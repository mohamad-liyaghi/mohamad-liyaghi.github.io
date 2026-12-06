/**
 * The only script the browser loads. The page is static HTML; this wires up
 * the two buttons and remembers the language choice, with one delegated
 * click listener. No framework.
 */
import "./styles.css";

const root = document.documentElement;
const THEME_COLOR = { light: "#f5f3ee", dark: "#0b2a1f" } as const;
type Theme = keyof typeof THEME_COLOR;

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

function applyTheme(t: Theme) {
  root.setAttribute("data-theme", t);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[t]);
}

// Follow the OS until the visitor picks a theme.
const dark = matchMedia("(prefers-color-scheme: dark)");
dark.addEventListener("change", (e) => {
  const stored = store.get("theme");
  if (stored !== "light" && stored !== "dark") applyTheme(e.matches ? "dark" : "light");
});

let copiedTimer = 0;

async function copyEmail(button: HTMLButtonElement) {
  const address = document.querySelector<HTMLAnchorElement>("[data-email]");
  const status = document.querySelector<HTMLElement>("[data-copy-status]");
  if (!address) return;
  try {
    // A permission prompt nobody answers would leave this pending forever.
    await Promise.race([
      navigator.clipboard.writeText(address.textContent ?? ""),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 1000)),
    ]);
    button.textContent = button.dataset.done ?? "";
    if (status) status.textContent = button.dataset.status ?? "";
    clearTimeout(copiedTimer);
    copiedTimer = window.setTimeout(() => {
      button.textContent = button.dataset.label ?? "";
      if (status) status.textContent = "";
    }, 2000);
  } catch {
    // No clipboard access: select the address so it can be copied by hand.
    const range = document.createRange();
    range.selectNodeContents(address);
    const sel = getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  }
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const action = target?.closest<HTMLElement>("[data-action]");
  if (action?.dataset.action === "toggle-theme") {
    const next: Theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    store.set("theme", next);
  } else if (action?.dataset.action === "copy-email") {
    void copyEmail(action as HTMLButtonElement);
  }
  const lang = target?.closest<HTMLAnchorElement>("a[data-lang]")?.dataset.lang;
  if (lang) store.set("lang", lang);
});
