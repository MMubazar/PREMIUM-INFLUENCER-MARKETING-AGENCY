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
