/**
 * Icons are <use> references into one inline sprite. Rendering an <Icon>
 * records its name; renderDocument() then inlines only the symbols the page
 * used, so each page carries a few kilobytes of SVG and no icon requests.
 */
import { ICONS, type IconName } from "./icons";

const used = new Set<IconName>();

export const resetIcons = () => used.clear();

export function Icon({ name, className }: { name: IconName; className?: string }) {
  used.add(name);
  return (
    <svg className={className ? `ic ${className}` : "ic"} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

const ATTRS = {
  lucide:
    'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"',
  simple: 'viewBox="0 0 24 24" fill="currentColor"',
} as const;

export function spriteMarkup(): string {
  const symbols = [...used]
    .sort()
    .map((name) => {
      const [kind, body] = ICONS[name];
      return `<symbol id="${name}" ${ATTRS[kind]}>${body}</symbol>`;
    })
    .join("");
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${symbols}<filter id="cobalt" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${COBALT}"/></filter></svg>`;
}

/**
 * The Medium covers are paper, spruce and lime. This 3x3 matrix maps those
 * three colours onto the site's (#edf1fc, #0a1438, #7d97ff); covers use it
 * as `filter: url(#cobalt)`, so new covers from the weekly sync match too.
 */
const COBALT = (() => {
  const hex = (x: string) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255) as [number, number, number];
  const src = ["#f5f3ee", "#103428", "#cff868"].map(hex);
  const dst = ["#edf1fc", "#0a1438", "#7d97ff"].map(hex);
  // Columns are colours: M · S = T, so M = T · S⁻¹.
  const S = [0, 1, 2].map((r) => src.map((c) => c[r]!));
  const T = [0, 1, 2].map((r) => dst.map((c) => c[r]!));
  const [[a, b, c], [d, e, f], [g, h, i]] = S as [[number, number, number], [number, number, number], [number, number, number]];
  const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  const inv = [
    [(e * i - f * h) / det, (c * h - b * i) / det, (b * f - c * e) / det],
    [(f * g - d * i) / det, (a * i - c * g) / det, (c * d - a * f) / det],
    [(d * h - e * g) / det, (b * g - a * h) / det, (a * e - b * d) / det],
  ];
  const M = T.map((row) => [0, 1, 2].map((col) => row.reduce((s, t, k) => s + t * inv[k]![col]!, 0)));
  return M.map((row) => `${row.map((v) => v.toFixed(4)).join(" ")} 0 0`).concat("0 0 0 1 0").join(" ");
})();
