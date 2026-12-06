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
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${symbols}</svg>`;
}
