/**
 * The generated artwork is allowed six hues and no others.
 *
 * Content files carry a loose pair of hues; this snaps them onto the brand arc
 * (warm magenta → amber, with a violet and a blue as cool counterpoints) so a
 * page of thirty generated plates still reads as one art direction. Edit the
 * stops here to re-tune every image on the site at once.
 */
export const HUE_STOPS: number[] = [342, 6, 26, 44, 266, 210];

export function brandHue(h: number) {
  const x = ((h % 360) + 360) % 360;
  let best = HUE_STOPS[0];
  let bestD = 999;
  for (const s of HUE_STOPS) {
    const d = Math.min(Math.abs(s - x), 360 - Math.abs(s - x));
    if (d < bestD) { bestD = d; best = s; }
  }
  return best;
}

/** Snaps a pair and guarantees the accent differs from the base. */
export function brandHues([a, b]: [number, number]): [number, number] {
  const base = brandHue(a);
  let accent = brandHue(b);
  if (accent === base) {
    const i = HUE_STOPS.indexOf(base);
    accent = HUE_STOPS[(i + 3) % HUE_STOPS.length];
  }
  return [base, accent];
}

/**
 * Wraps a hue so it can be rotated at runtime from CSS.
 *
 * The generated artwork is server-rendered SVG, so a theme change cannot
 * re-render it. Emitting the hue as `calc(<base>deg + var(--art-hue-shift))`
 * lets a single custom property on :root recolour every plate and portrait on
 * the page instantly, with no filter and no repaint cost.
 *
 * NOTE: `var()` is not substituted inside SVG presentation attributes, so any
 * colour built with this MUST be applied through `style`, never `fill=`.
 */
export function artHue(h: number) {
  return `calc(${h}deg + var(--art-hue-shift, 0deg))`;
}

/** Saturation, scalable at runtime — lets a skin read muted or electric. */
export function artSat(s: number) {
  return `calc(${s}% * var(--art-sat, 1))`;
}
