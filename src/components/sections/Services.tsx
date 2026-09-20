"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, ensureGsap, reduced, finePointer } from "@/lib/motion";
import { Reveal } from "@/components/animations/Reveal";
import { Plate } from "@/components/visual/Plate";
import { services } from "@/data/services";

/**
 * Service index. Rows open on hover and a preview plate tracks the cursor —
 * on touch the plate never mounts and every description is already visible.
 */
export function Services({ full = false }: { full?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const track = (e: React.PointerEvent) => {
    ensureGsap();
    const el = preview.current;
    if (!el || reduced() || !finePointer()) return;
    if (!moved.current) {
      gsap.set(el, { x: e.clientX + 28, y: e.clientY - 150 });
      moved.current = true;
    }
    gsap.to(el, { x: e.clientX + 28, y: e.clientY - 150, duration: 0.65, ease: "power3.out" });
  };

  return (
    <section
      aria-labelledby="services-heading"
      className={full ? "border-b border-[var(--rule)] pb-[var(--bay)] pt-[clamp(2rem,4vw,3.5rem)]" : "u-bay border-b border-[var(--rule)]"}
      onPointerMove={track}
      onPointerLeave={() => { setActive(null); moved.current = false; }}
    >
      <div className="u-shell">
        {/* The services page states this in its own H1, so the section header
            only appears where the list is a section of a longer page. */}
        {!full ? (
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
            <h2 id="services-heading" className="u-display u-d2 max-w-[13ch]">
              What we do
            </h2>
            <p className="u-body max-w-[34ch] text-[0.95rem]">
              Eight things, offered separately or as one programme. Most clients start with
              one and add the rest when the first one works.
            </p>
          </div>
        ) : (
          <h2 id="services-heading" className="sr-only">Services</h2>
        )}

        <ul className="border-t border-[var(--rule)]">
          {services.map((s, i) => (
            <li key={s.id} className="border-b border-[var(--rule)]">
              <Reveal variant="up" delay={Math.min(i, 4) * 0.05}>
                <div
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  data-cursor={full ? undefined : "explore"}
                  className="group relative"
                >
                  <Link
                    href={`/services#${s.id}`}
                    id={full ? s.id : undefined}
                    className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 py-7 md:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,0.92fr)_2rem] md:gap-x-8 md:py-9"
                    aria-label={`${s.title} — ${s.lede}`}
                  >
                    <span className="u-num text-[0.9rem] text-[color:var(--grey)] transition-colors duration-500 group-hover:text-[color:var(--signal)] md:text-[1.05rem]">
                      {s.id}
                    </span>

                    <h3 className="u-display text-[clamp(1.5rem,3.4vw,2.7rem)] leading-[0.95] transition-transform duration-600 ease-[var(--ease)] md:group-hover:translate-x-2">
                      {s.title}
                    </h3>

                    <p
                      className={`col-start-2 mt-3 text-[0.9rem] leading-relaxed text-[color:var(--grey)] transition-colors duration-500 group-hover:text-[color:var(--bone-dim)] md:col-start-3 md:mt-0 md:text-[0.95rem] ${full ? "" : "max-w-[42ch]"}`}
                    >
                      {s.lede}
                    </p>

                    <svg viewBox="0 0 22 10" className="col-start-2 mt-4 hidden h-2.5 w-[22px] text-[color:var(--grey)] transition-all duration-500 ease-[var(--ease)] group-hover:translate-x-1.5 group-hover:text-[color:var(--signal)] md:col-start-4 md:mt-0 md:block" aria-hidden>
                      <path d="M0 5h20" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M15.5 0.5 20 5l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </Link>

                  {full && (
                    <div className="grid gap-6 pb-9 md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-x-8">
                      <span aria-hidden className="hidden md:block" />
                      <div>
                        <p className="u-body">{s.body}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {s.deliverables.map((d) => (
                            <li key={d} className="rounded-full border border-[var(--rule)] px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.1em] text-[color:var(--bone-dim)]">
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      {/* Cursor-tracked preview — desktop only, never rendered for touch */}
      {!full && (
        <div
          ref={preview}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[60] hidden lg:block"
        >
          <div
            className="h-[19rem] w-[14rem] overflow-hidden transition-[opacity,transform] duration-500 ease-[var(--ease)]"
            style={{ opacity: active === null ? 0 : 1, transform: `scale(${active === null ? 0.9 : 1})` }}
          >
            {services.map((s, i) => (
              <div
                key={s.id}
                className="absolute inset-0 transition-opacity duration-400"
                style={{ opacity: active === i ? 1 : 0 }}
              >
                <Plate seed={`svc-${s.id}`} hues={s.hues} variant="strata" className="size-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
