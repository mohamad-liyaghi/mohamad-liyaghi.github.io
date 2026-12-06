/**
 * The butterfly mark, the same master paths as scripts/og/mark.js (which draws
 * the favicon, app icons, share cards and the README banner). Each half is its
 * own group so the wings can beat on hover; colours come from the theme.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <g className="mark__l">
        <path className="mark__f" d="M2 32V4A28 28 0 0 1 30 32Z" />
        <path className="mark__h" d="M6 36H30L26 60A34 34 0 0 1 6 36Z" />
      </g>
      <g className="mark__r">
        <path className="mark__f" d="M62 32V4A28 28 0 0 0 34 32Z" />
        <path className="mark__h" d="M58 36H34L38 60A34 34 0 0 0 58 36Z" />
      </g>
    </svg>
  );
}
