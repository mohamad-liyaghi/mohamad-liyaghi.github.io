/*
  The mark: a white "ML" drawn as one stroke (the M's last stem runs on into
  the L's foot) inside a cobalt disc. Every icon and image the site ships is
  built from this one function, so the shapes never drift apart.

  A classic script on purpose: og.html and icon.html load it with
  <script src> from file:// (where ES modules are blocked), and build.mjs
  imports it for the same global.

  mark({ tile, disc, glow }) returns an SVG string on a 64×64 grid.
    tile  "none"   transparent, the disc fills the square (favicon)
          "round"  near-black rounded square, transparent corners (icon-192/512)
          "full"   near-black full bleed; the OS crops it (apple-touch, maskable)
    disc  the disc's diameter as a share of the square, 0..1
    glow  draw the soft cobalt light at the top of the tile
*/
(function (root) {
  const C = {
    bg: "#07080c",
    accent: "#3d5cff",
    accentDeep: "#2a48f5",
    accentLight: "#5d78ff",
    ink: "#ffffff",
  };

  // The glyph in units of the disc's radius, centred on (0, 0): left stem,
  // the M's valley, right stem, then the L's foot to the right. Cut on the
  // 16 px grid: with the disc filling the square, at 16 and 32 px every stem,
  // the cap height and the baseline land on whole pixels (a 2 px stroke at
  // 16). The box sits half a pixel right of centre, which the light foot
  // balances optically.
  const G = { left: -0.5, right: 0.25, foot: 0.625, top: -0.5, bottom: 0.5, valley: 0.125 };

  function glyph(cx, cy, r, stroke, centre = false) {
    const dx = centre ? -((G.left + G.foot) / 2) * r : 0;
    const x = (u) => +(cx + dx + u * r).toFixed(2);
    const y = (u) => +(cy + u * r).toFixed(2);
    const mid = (G.left + G.right) / 2;
    const d = `M${x(G.left)} ${y(G.bottom)}V${y(G.top)}L${x(mid)} ${y(G.valley)}L${x(G.right)} ${y(G.top)}V${y(G.bottom)}H${x(G.foot)}`;
    return `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${+(stroke * r).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function mark({ tile = "none", disc = 1, glow = false } = {}) {
    const r = 32 * disc;
    const parts = [];
    const defs = [];
    if (tile !== "none") {
      parts.push(`<rect width="64" height="64"${tile === "round" ? ' rx="14.4"' : ""} fill="${C.bg}"/>`);
      if (glow) {
        defs.push(
          `<radialGradient id="glow" cx="32" cy="0" r="46" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.accent}" stop-opacity=".55"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient>`,
        );
        parts.push(`<rect width="64" height="64"${tile === "round" ? ' rx="14.4"' : ""} fill="url(#glow)"/>`);
      }
      // Lit from above: a lighter top edge and a deeper bottom, as on the site's buttons.
      defs.push(
        `<linearGradient id="disc" x1="0" y1="${32 - r}" x2="0" y2="${32 + r}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.accentLight}"/><stop offset="1" stop-color="${C.accentDeep}"/></linearGradient>`,
      );
      parts.push(`<circle cx="32" cy="32" r="${+r.toFixed(2)}" fill="url(#disc)"/>`);
      parts.push(
        `<circle cx="32" cy="32" r="${+(r - 0.35).toFixed(2)}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width=".7"/>`,
      );
    } else {
      // Favicon: flat, full size; detail is lost at 16px anyway.
      parts.push(`<circle cx="32" cy="32" r="${+r.toFixed(2)}" fill="${C.accent}"/>`);
    }
    // The favicon keeps the pixel grid and a bolder stroke for 16 px; the app
    // icons are large enough for a smaller, truly centred glyph with more air.
    parts.push(tile === "none" ? glyph(32, 32, r, 0.25) : glyph(32, 32, r * 0.84, 0.24, true));
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
      (defs.length ? `<defs>${defs.join("")}</defs>` : "") +
      parts.join("") +
      `</svg>`
    );
  }

  root.MARK = { mark, colors: C };
})(globalThis);
