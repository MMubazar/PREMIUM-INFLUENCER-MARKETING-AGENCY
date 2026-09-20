import { seeded } from "@/lib/utils";
import { artHue, artSat, brandHues } from "@/lib/palette";

/**
 * Generated campaign artwork.
 *
 * ART DIRECTION: photograms. A near-black field, ONE hue, hard-edged geometry
 * and a halftone screen — printed matter, not a gradient mesh. The second hue
 * appears only as a hairline, so a page full of these still reads as one system.
 *
 * Every colour is applied through `style` rather than a `fill` attribute: SVG
 * presentation attributes do not substitute `var()`, and the hues carry a
 * runtime-rotatable custom property (see `artHue`).
 *
 * Pass `src` (image) or `video` and this component steps aside entirely.
 */
export function Plate({
  seed,
  hues,
  src,
  video,
  alt,
  className = "",
  variant = "field",
}: {
  seed: string;
  hues: [number, number];
  src?: string;
  video?: string;
  alt?: string;
  className?: string;
  variant?: "field" | "aperture" | "strata";
}) {
  if (video) {
    return (
      <video
        className={className}
        src={video}
        poster={src}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
      />
    );
  }
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt ?? ""} className={className} loading="lazy" decoding="async" />;
  }

  const r = seeded(seed);
  const uid = `g${Math.abs(
    seed.split("").reduce((a, c) => (a * 33 + c.charCodeAt(0)) | 0, 11),
  ).toString(36)}`;

  const [h, accentH] = brandHues(hues);
  const ink = `hsl(${artHue(h)} ${artSat(46)} 4%)`;
  const lit = `hsl(${artHue(h)} ${artSat(88)} 56%)`;
  const mid = `hsl(${artHue(h)} ${artSat(72)} 26%)`;
  const hair = `hsl(${artHue(accentH)} ${artSat(90)} 62%)`;

  const rot = Math.round((r() - 0.5) * 24);
  const cx = 200 + r() * 400;
  const cy = 180 + r() * 240;
  const rad = 110 + r() * 110;
  const barX = 40 + r() * 300;
  const barW = 220 + r() * 220;
  const hairY = 90 + r() * 420;

  return (
    <svg
      viewBox="0 0 800 600"
      className={className}
      role="img"
      aria-label={alt ?? "Generated campaign artwork"}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* One-hue duotone ramp, posterised rather than smooth */}
        <linearGradient id={`${uid}-ramp`} x1="0" y1="1" x2="0.7" y2="0">
          <stop offset="0%" style={{ stopColor: ink }} />
          <stop offset="34%" style={{ stopColor: mid }} />
          <stop offset="72%" style={{ stopColor: lit }} />
          <stop offset="100%" style={{ stopColor: lit }} />
        </linearGradient>

        <radialGradient id={`${uid}-pool`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" style={{ stopColor: lit, stopOpacity: 0.95 }} />
          <stop offset="62%" style={{ stopColor: mid, stopOpacity: 0.5 }} />
          <stop offset="100%" style={{ stopColor: ink, stopOpacity: 0 }} />
        </radialGradient>

        {/* Halftone screen that opens up toward one corner */}
        <pattern id={`${uid}-half`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2.2" cy="2.2" r="1.9" style={{ fill: ink }} />
        </pattern>
        <linearGradient id={`${uid}-mask`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="58%" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${uid}-halfmask`}>
          <rect width="800" height="600" fill={`url(#${uid}-mask)`} />
        </mask>

        <filter id={`${uid}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="4" seed={Math.floor(r() * 90)} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="800" height="600" style={{ fill: ink }} />

      {variant === "field" && (
        <>
          <ellipse cx={cx} cy={cy} rx={rad * 1.9} ry={rad * 1.5} fill={`url(#${uid}-pool)`} />
          <g transform={`rotate(${rot} 400 300)`} style={{ fill: "none", stroke: lit }}>
            <circle cx={cx} cy={cy} r={rad} strokeWidth="1.5" strokeOpacity="0.85" />
            <circle cx={cx} cy={cy} r={rad * 0.58} strokeWidth="1" strokeOpacity="0.4" />
          </g>
        </>
      )}

      {variant === "aperture" && (
        <>
          <g transform={`rotate(${rot} 400 300)`}>
            <rect x={barX} y="-140" width={barW} height="880" fill={`url(#${uid}-ramp)`} />
            <rect x={barX + barW + 22} y="-140" width="3" height="880" opacity="0.65" style={{ fill: lit }} />
          </g>
          <circle cx={cx} cy={cy} r={rad * 0.9} opacity="0.9" style={{ fill: ink }} />
          <circle cx={cx} cy={cy} r={rad * 0.9} strokeWidth="1.5" opacity="0.85" style={{ fill: "none", stroke: lit }} />
          <circle cx={cx} cy={cy} r={rad * 0.42} opacity="0.5" style={{ fill: lit }} />
        </>
      )}

      {variant === "strata" && (
        <g transform={`rotate(${rot * 0.35} 400 300)`}>
          {Array.from({ length: 9 }).map((_, i) => {
            const y = i * 74 - 40;
            const hgt = 24 + (i % 3) * 22;
            return (
              <rect
                key={i}
                x="-60"
                y={y}
                width="920"
                height={hgt}
                opacity={0.16 + i * 0.075}
                style={{ fill: i % 2 ? lit : mid }}
              />
            );
          })}
          <ellipse cx={cx} cy={cy} rx={rad * 1.5} ry={rad} fill={`url(#${uid}-pool)`} opacity="0.55" />
        </g>
      )}

      {/* Print screen + the single accent hairline */}
      <rect width="800" height="600" fill={`url(#${uid}-half)`} mask={`url(#${uid}-halfmask)`} opacity="0.62" />
      <rect x="0" y={hairY} width="800" height="1.5" opacity="0.8" style={{ fill: hair }} />
      <rect width="800" height="600" filter={`url(#${uid}-grain)`} opacity="0.3" style={{ mixBlendMode: "overlay" }} />
    </svg>
  );
}
