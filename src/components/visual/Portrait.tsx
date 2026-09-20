import { seeded } from "@/lib/utils";
import { artHue, artSat, brandHues } from "@/lib/palette";

/**
 * Generated creator portrait.
 *
 * ART DIRECTION: flash-lit silhouettes. Faces are deliberately absent — these
 * are demo creators, and drawing invented faces would misrepresent real people.
 * The result is deterministic from `seed`, so server and client render the same
 * artwork and the roster has a single, consistent visual identity.
 *
 * To use photography instead, pass `src` and this component steps aside.
 */
export function Portrait({
  seed,
  hues,
  src,
  alt,
  className = "",
}: {
  seed: string;
  hues: [number, number];
  src?: string;
  alt?: string;
  className?: string;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt ?? ""} className={className} loading="lazy" decoding="async" />;
  }

  const r = seeded(seed);
  const uid = `p${Math.abs(
    seed.split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7),
  ).toString(36)}`;

  const [h1, h2] = brandHues(hues);
  // Applied through `style`, never `fill=`: SVG presentation attributes do not
  // substitute var(), and these hues carry a runtime-rotatable custom property.
  const base = `hsl(${artHue(h1)} ${artSat(64)} 7%)`;
  const glow = `hsl(${artHue(h2)} ${artSat(92)} 58%)`;
  const glow2 = `hsl(${artHue(h1)} ${artSat(96)} 62%)`;

  // Figure proportions — head, short neck, torso bell, kept in the upper
  // two-thirds so a 4:5 crop reads as a portrait. Every value is seeded, so the
  // roster varies in build, crop and silhouette rather than only in colour.
  const tilt = (r() - 0.5) * 11;
  const headR = 46 + r() * 26;
  const headCy = 146 + r() * 52;
  const neckW = headR * (0.58 + r() * 0.22);
  const spread = 96 + r() * 62;
  const hairStyle = Math.floor(r() * 7);
  const rimDir = r() > 0.5 ? 1 : -1;
  const earring = r() > 0.52;
  const glasses = r() > 0.78;
  const collar = r() > 0.55;
  const glowX = 24 + r() * 52;
  const glowY = 16 + r() * 34;

  const shoulderTop = headCy + headR + 34 + r() * 26;
  const torso = `M ${200 - spread - 42} 520
    C ${200 - spread - 24} ${shoulderTop + 96} ${200 - spread + 18} ${shoulderTop} 200 ${shoulderTop}
    C ${200 + spread - 18} ${shoulderTop} ${200 + spread + 24} ${shoulderTop + 96} ${200 + spread + 42} 520 Z`;

  const neck = `M ${200 - neckW / 2} ${headCy + headR - 16} h ${neckW} v ${headR + 40} h -${neckW} Z`;

  const scallop = (rx: number, ry: number, lobes: number) => {
    let d = `M ${200 - rx} ${headCy - 4}`;
    for (let i = 0; i < lobes; i++) {
      const x0 = 200 - rx + (rx * 2 * i) / lobes;
      const x1 = 200 - rx + (rx * 2 * (i + 1)) / lobes;
      d += ` C ${x0} ${headCy - ry - 26} ${x1} ${headCy - ry - 26} ${x1} ${headCy - 4}`;
    }
    return `${d} z`;
  };

  const hair = [
    // 0 — volume
    `M 200 ${headCy - 6} m -${headR + 17} 0 a ${headR + 17} ${headR + 13} 0 1 1 ${(headR + 17) * 2} 0 z`,
    // 1 — long, falling past the jaw
    `M ${200 - headR - 6} ${headCy - 26} q -20 ${headR * 1.9} 4 ${headR * 2.5} l 30 8 q -26 -${headR * 1.6} -10 -${headR * 2.3} z
     M ${200 + headR + 6} ${headCy - 26} q 20 ${headR * 1.9} -4 ${headR * 2.5} l -30 8 q 26 -${headR * 1.6} 10 -${headR * 2.3} z
     M 200 ${headCy - 12} m -${headR + 6} 0 a ${headR + 6} ${headR * 0.92} 0 1 1 ${(headR + 6) * 2} 0 z`,
    // 2 — cropped close
    `M 200 ${headCy - headR * 0.34} m -${headR + 2} 0 a ${headR + 2} ${headR * 0.74} 0 1 1 ${(headR + 2) * 2} 0 z`,
    // 3 — tied up
    `M 200 ${headCy - headR - 12} m -25 0 a 27 28 0 1 1 50 0 z
     M 200 ${headCy - headR * 0.3} m -${headR + 2} 0 a ${headR + 2} ${headR * 0.7} 0 1 1 ${(headR + 2) * 2} 0 z`,
    // 4 — wrapped
    `M ${200 - headR - 7} ${headCy - 6} q ${headR + 7} -${headR + 44} ${(headR + 7) * 2} 0 q -${headR + 7} -28 -${(headR + 7) * 2} 0 z`,
    // 5 — curls
    scallop(headR + 12, headR * 0.72, 5),
    // 6 — shaved: no hair mass at all
    "",
  ][hairStyle];

  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role="img"
      aria-label={alt ?? "Generated abstract portrait"}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`${uid}-flash`} cx={`${glowX}%`} cy={`${glowY}%`} r="62%">
          <stop offset="0%" style={{ stopColor: glow, stopOpacity: 0.95 }} />
          <stop offset="46%" style={{ stopColor: glow2, stopOpacity: 0.42 }} />
          <stop offset="100%" style={{ stopColor: base, stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: glow }} />
          <stop offset="100%" style={{ stopColor: glow2 }} />
        </linearGradient>
        <pattern id={`${uid}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1.6" cy="1.6" r="1.1" fillOpacity="0.5" style={{ fill: glow }} />
        </pattern>
        <filter id={`${uid}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id={`${uid}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed={Math.floor(r() * 100)} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <clipPath id={`${uid}-figure`}>
          <g transform={`rotate(${tilt} 200 260)`}>
            <path d={torso} />
            <path d={neck} />
            <circle cx="200" cy={headCy} r={headR} />
            {hair && <path d={hair} />}
          </g>
        </clipPath>
      </defs>

      <rect width="400" height="500" style={{ fill: base }} />
      <rect width="400" height="500" fill={`url(#${uid}-flash)`} />

      {/* Soft chromatic fields behind the figure */}
      <g filter={`url(#${uid}-soft)`} opacity="0.7">
        <ellipse cx={90 + r() * 220} cy={90 + r() * 120} rx="120" ry="80" opacity="0.55" style={{ fill: glow2 }} />
        <ellipse cx={80 + r() * 240} cy={330 + r() * 120} rx="150" ry="90" opacity="0.35" style={{ fill: glow }} />
      </g>

      {/* Chromatic rim: bright figure offset behind the dark one */}
      <g transform={`rotate(${tilt} 200 260) translate(${rimDir * 9} -9)`} fill={`url(#${uid}-rim)`}>
        <path d={torso} />
        <path d={neck} />
        <circle cx="200" cy={headCy} r={headR} />
        {hair && <path d={hair} />}
      </g>

      <g transform={`rotate(${tilt} 200 260)`} style={{ fill: base }}>
        <path d={torso} />
        <path d={neck} />
        <circle cx="200" cy={headCy} r={headR} />
        {hair && <path d={hair} />}
      </g>

      {/* Halftone texture, clipped to the figure only */}
      <g clipPath={`url(#${uid}-figure)`} opacity="0.5">
        <rect width="400" height="500" fill={`url(#${uid}-dots)`} />
        <rect x="0" y={headCy + headR + 30} width="400" height="3" opacity="0.45" style={{ fill: glow }} />
      </g>

      {/* Small human signals */}
      <g transform={`rotate(${tilt} 200 260)`} strokeWidth="3" opacity="0.9" style={{ stroke: glow, fill: "none" }}>
        {earring && <circle cx={200 - headR + 8} cy={headCy + 26} r="8" />}
        {collar && (
          <path
            d={`M ${200 - neckW * 1.5} ${shoulderTop + 16} l ${neckW * 1.5} ${neckW * 0.6} l ${neckW * 1.5} -${neckW * 0.6}`}
            strokeWidth="2.5"
            opacity="0.7"
          />
        )}
        {glasses && (
          <>
            <rect x={200 - headR + 6} y={headCy - 10} width="30" height="22" rx="10" />
            <rect x={200 + headR - 36} y={headCy - 10} width="30" height="22" rx="10" />
            <line x1={200 - headR + 36} y1={headCy + 1} x2={200 + headR - 36} y2={headCy + 1} />
          </>
        )}
      </g>

      <rect width="400" height="500" filter={`url(#${uid}-grain)`} opacity="0.2" style={{ mixBlendMode: "overlay" }} />
    </svg>
  );
}
