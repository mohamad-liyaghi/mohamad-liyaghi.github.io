/*
  The mark: a butterfly built from four arcs. The forewings are two quarter
  circles whose curves meet at the body, so the top half is also an M; the
  hindwings are wedges of a larger circle that taper into the body. Cobalt
  forewings, periwinkle hindwings. Every icon and image the site ships is
  built from this file, and src/components/Mark.tsx draws the same paths, so
  the shapes never drift apart.

  A classic script on purpose: og.html and icon.html load it with
  <script src> from file:// (where ES modules are blocked), and build.mjs
  imports it for the same global.

  Two drawings on the same 64×64 grid:
    master  every coordinate is even, so at 32 px every straight edge lands on
            a whole pixel (body gap 2 px, wing gap 2 px). Used at 32 and up.
    small   cut for 16 px: the body gap widens to 2 px there and the wings to
            whole pixels. Used for favicon.svg (a tab is 16 css px) and the
            16 px image in favicon.ico.

  mark({ tile, size, glow, palette, drawing }) returns an SVG string.
    tile     "none"   transparent, the butterfly fills the square
             "round"  near-black rounded square, transparent corners (icon-192/512)
             "full"   near-black full bleed; the OS crops it (apple-touch, maskable)
    size     the butterfly's width as a share of the square, 0..1
    glow     the soft cobalt light at the top of the tile
    palette  "dark" | "light" | "tab" (flat, holds on light and dark tab
             strips; favicon.ico) | "auto" (follows prefers-color-scheme;
             favicon.svg)
    drawing  "master" | "small"
*/
(function (root) {
  const C = {
    bg: "#07080c",
    accent: "#3d5cff",
    accentDeep: "#2a48f5",
    accentLight: "#5d78ff",
    accentHi: "#8fa3ff",
    ink: "#ffffff",
  };

  // Fore and hind wing paths for both halves, on the 64 grid. The right half is
  // the left mirrored across x = 32, written out so the SVG needs no transforms.
  const DRAWINGS = {
    master: {
      fore: "M2 32V4A28 28 0 0 1 30 32ZM62 32V4A28 28 0 0 0 34 32Z",
      hind: "M6 36H30L26 60A34 34 0 0 1 6 36ZM58 36H34L38 60A34 34 0 0 0 58 36Z",
    },
    small: {
      fore: "M0 32V4A28 28 0 0 1 28 32ZM64 32V4A28 28 0 0 0 36 32Z",
      hind: "M6 36H28L26 60A34 34 0 0 1 6 36ZM58 36H36L38 60A34 34 0 0 0 58 36Z",
    },
  };

  // Forewing, hindwing. On dark the forewings are lit from above like the
  // site's buttons; on light both tones step down so they hold on paper.
  const PALETTES = {
    dark: { fore: [C.accentLight, C.accent], hind: C.accentHi },
    light: { fore: [C.accent, C.accentDeep], hind: "#6f86ff" },
  };

  function wings(drawing, palette, id) {
    const d = DRAWINGS[drawing];
    if (palette === "tab") {
      return `<path fill="${C.accent}" d="${d.fore}"/><path fill="#7a90ff" d="${d.hind}"/>`;
    }
    if (palette === "auto") {
      // Flat colours: a tab icon is too small for a gradient to show.
      return (
        `<style>.f{fill:${C.accentDeep}}.h{fill:#6f86ff}` +
        `@media (prefers-color-scheme:dark){.f{fill:${C.accentLight}}.h{fill:${C.accentHi}}}</style>` +
        `<path class="f" d="${d.fore}"/><path class="h" d="${d.hind}"/>`
      );
    }
    const p = PALETTES[palette];
    return (
      `<defs><linearGradient id="${id}" x1="0" y1="4" x2="0" y2="32" gradientUnits="userSpaceOnUse">` +
      `<stop offset="0" stop-color="${p.fore[0]}"/><stop offset="1" stop-color="${p.fore[1]}"/></linearGradient></defs>` +
      `<path fill="url(#${id})" d="${d.fore}"/><path fill="${p.hind}" d="${d.hind}"/>`
    );
  }

  function mark({ tile = "none", size = 1, glow = false, palette = "dark", drawing = "master" } = {}) {
    const parts = [];
    const defs = [];
    if (tile !== "none") {
      const rx = tile === "round" ? ' rx="14.4"' : "";
      parts.push(`<rect width="64" height="64"${rx} fill="${C.bg}"/>`);
      if (glow) {
        defs.push(
          `<radialGradient id="glow" cx="32" cy="0" r="46" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.accent}" stop-opacity=".55"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient>`,
        );
        parts.push(`<rect width="64" height="64"${rx} fill="url(#glow)"/>`);
      }
    }
    // Scale the 64 grid butterfly about the centre of the square.
    const s = +size.toFixed(4);
    const t = +(32 * (1 - s)).toFixed(3);
    const body = wings(drawing, palette, "fore");
    parts.push(s === 1 ? body : `<g transform="translate(${t} ${t}) scale(${s})">${body}</g>`);
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
      (defs.length ? `<defs>${defs.join("")}</defs>` : "") +
      parts.join("") +
      `</svg>`
    );
  }

  root.MARK = { mark, colors: C, drawings: DRAWINGS };
})(globalThis);
