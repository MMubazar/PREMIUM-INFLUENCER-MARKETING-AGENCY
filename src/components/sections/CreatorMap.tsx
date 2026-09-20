"use client";

import { useState } from "react";
import { locations } from "@/data/locations";
import { Reveal } from "@/components/animations/Reveal";

/**
 * A board, not a world map. The geography is indicative — drawing coastlines
 * would claim a precision the roster data does not have — so the panel is built
 * as a signal board: a dot field, latitude bands and nine labelled nodes.
 */
export function CreatorMap() {
  const [active, setActive] = useState(locations[0].id);
  const current = locations.find((l) => l.id === active)!;
  const total = locations.reduce((n, l) => n + l.creators, 0);
  const max = Math.max(...locations.map((l) => l.creators));

  const px = (l: { x: number }) => (l.x / 100) * 160;
  const py = (l: { y: number }) => (l.y / 100) * 90;

  return (
    <section aria-labelledby="map-heading" className="u-bay border-b border-[var(--rule)]">
      <div className="u-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="map-heading" className="u-display u-d3 max-w-[16ch]">
            Where the roster lives
          </h2>
          <p className="u-body max-w-[34ch] text-[0.92rem]">
            {total} creators across nine cities — sample distribution for this demo. Local casting,
            local language, local posting hours.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
          <Reveal variant="blur">
            <div className="relative aspect-square w-full border border-[var(--rule)] bg-[#08080a] sm:aspect-3/2 lg:aspect-16/9">
              <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" aria-hidden preserveAspectRatio="none">
                <defs>
                  <pattern id="map-dots" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
                    <circle cx="0.8" cy="0.8" r="0.34" fill="var(--bone)" fillOpacity="0.22" />
                  </pattern>
                </defs>
                <rect width="160" height="90" fill="url(#map-dots)" />

                {/* latitude bands */}
                {[22, 45, 68].map((y) => (
                  <line key={y} x1="0" y1={y} x2="160" y2={y} stroke="var(--bone)" strokeOpacity="0.07" strokeWidth="0.3" />
                ))}

                {/* routes from the selected city */}
                {locations.map((l) => {
                  if (l.id === current.id) return null;
                  const x1 = px(current), y1 = py(current), x2 = px(l), y2 = py(l);
                  const mx = (x1 + x2) / 2;
                  const my = (y1 + y2) / 2 - Math.abs(x2 - x1) * 0.16;
                  return (
                    <path
                      key={l.id}
                      d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
                      fill="none"
                      stroke="var(--signal)"
                      strokeWidth="0.26"
                      strokeOpacity="0.4"
                    />
                  );
                })}
              </svg>

              {/* crop marks */}
              {["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "left-2 bottom-2 border-l border-b", "right-2 bottom-2 border-r border-b"].map((c) => (
                <span key={c} className={`pointer-events-none absolute size-3 border-[var(--rule-strong)] ${c}`} aria-hidden />
              ))}

              {locations.map((l, i) => {
                const on = l.id === active;
                const above = i % 2 === 1;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onPointerEnter={() => setActive(l.id)}
                    onFocus={() => setActive(l.id)}
                    onClick={() => setActive(l.id)}
                    aria-pressed={on}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 p-2"
                    style={{ left: `${l.x}%`, top: `${l.y}%` }}
                  >
                    <span className="sr-only">{`${l.city}, ${l.country} — ${l.creators} creators`}</span>
                    <span
                      className={`block rounded-full transition-all duration-500 ease-[var(--ease)] ${
                        on ? "size-2.5 bg-[var(--signal)]" : "size-1.5 bg-[var(--bone)]/60 group-hover:bg-[var(--bone)]"
                      }`}
                    />
                    {on && (
                      <>
                        <span className="absolute left-1/2 top-1/2 -z-10 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--signal)]/60" />
                        <span className="absolute left-1/2 top-1/2 -z-10 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--signal)]/20" />
                      </>
                    )}
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.58rem] uppercase tracking-[0.1em] transition-colors duration-400 ${
                        above ? "bottom-[calc(50%+0.7rem)]" : "top-[calc(50%+0.7rem)]"
                      } ${on ? "text-[color:var(--signal)]" : "text-[color:var(--grey)] group-hover:text-[color:var(--bone)]"}`}
                    >
                      {l.city} <span className="tabular-nums opacity-70">{l.creators}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div>
            <p className="u-meta">Selected city</p>
            <p className="u-display mt-3 text-[clamp(2rem,4.6vw,3.2rem)] leading-[0.92]">{current.city}</p>
            <p className="mt-2 text-[0.85rem] text-[color:var(--grey)]">{current.country}</p>

            <p className="u-num mt-7 text-[clamp(2.4rem,5vw,3.8rem)] text-[color:var(--signal)]">
              {current.creators}
            </p>
            <p className="mt-1.5 text-[0.85rem] text-[color:var(--bone-dim)]">sample creators in this market</p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {current.categories.map((c) => (
                <li key={c} className="rounded-full border border-[var(--rule)] px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.1em] text-[color:var(--bone-dim)]">
                  {c}
                </li>
              ))}
            </ul>

            {/* City index, doubling as the distribution chart */}
            <ul className="mt-9 border-t border-[var(--rule)]">
              {locations.map((l) => {
                const on = l.id === active;
                return (
                  <li key={l.id} className="border-b border-[var(--rule)]">
                    <button
                      type="button"
                      onClick={() => setActive(l.id)}
                      onPointerEnter={() => setActive(l.id)}
                      className="grid w-full grid-cols-[6.5rem_minmax(0,1fr)_2rem] items-center gap-3 py-2.5 text-left"
                    >
                      <span className={`text-[0.8rem] transition-colors duration-300 ${on ? "text-[color:var(--signal)]" : "text-[color:var(--bone-dim)]"}`}>
                        {l.city}
                      </span>
                      <span className="h-px w-full bg-[var(--rule)]">
                        <span
                          className="block h-px origin-left transition-[transform,background-color] duration-500 ease-[var(--ease)]"
                          style={{
                            transform: `scaleX(${l.creators / max})`,
                            background: on ? "var(--signal)" : "var(--bone-dim)",
                          }}
                        />
                      </span>
                      <span className={`text-right text-[0.75rem] tabular-nums ${on ? "text-[color:var(--signal)]" : "text-[color:var(--grey)]"}`}>
                        {l.creators}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
