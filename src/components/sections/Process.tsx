"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, ensureGsap } from "@/lib/motion";
import { Plate } from "@/components/visual/Plate";
import { TextReveal } from "@/components/animations/TextReveal";
import { process } from "@/data/process";

/**
 * Pinned timeline. The step list is the real content and works on its own; the
 * pinning and the changing plate are enhancements for large screens.
 */
export function Process() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    ensureGsap();
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", el);
      const triggers = steps.map((s, i) =>
        ScrollTrigger.create({
          trigger: s,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: ({ isActive }) => isActive && setActive(i),
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    });
    return () => mm.revert();
  }, []);

  return (
    <section aria-labelledby="process-heading" className="u-bay border-b border-[var(--rule)]">
      <div className="u-shell" ref={root}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <TextReveal as="h2" id="process-heading" className="u-display u-d2" lines={["How a campaign", "gets made."]} />
          <p className="u-body max-w-[32ch] text-[0.95rem]">
            Twelve weeks, six stages. The commercial number is agreed in the first one and
            reported in the last, whichever way it goes.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
          {/* Steps */}
          <ol className="border-t border-[var(--rule)]">
            {process.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.id} data-step className="border-b border-[var(--rule)]">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    className="grid w-full grid-cols-[3rem_minmax(0,1fr)] items-start gap-x-4 py-7 text-left md:grid-cols-[4rem_minmax(0,1fr)] md:gap-x-7"
                  >
                    <span
                      className={`u-num pt-1 text-[0.95rem] transition-colors duration-500 ${on ? "text-[color:var(--signal)]" : "text-[color:var(--grey)]"}`}
                    >
                      {s.id}
                    </span>

                    <span>
                      <span className="flex flex-wrap items-baseline gap-x-4">
                        <span
                          className={`u-display text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[0.95] transition-[color,transform] duration-600 ease-[var(--ease)] ${on ? "text-[color:var(--bone)] md:translate-x-1.5" : "text-[color:var(--grey)]"}`}
                        >
                          {s.title}
                        </span>
                        <span className="u-meta text-[0.6rem]">{s.duration}</span>
                      </span>

                      <span
                        className="grid transition-[grid-template-rows,opacity] duration-600 ease-[var(--ease)]"
                        style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0.001 }}
                      >
                        <span className="overflow-hidden">
                          <span className="u-body mt-3 block text-[0.92rem]">{s.text}</span>
                          <span className="mt-4 flex flex-wrap gap-2">
                            {s.detail.map((d) => (
                              <span key={d} className="rounded-full border border-[var(--rule)] px-3 py-1 text-[0.68rem] uppercase tracking-[0.1em] text-[color:var(--bone-dim)]">
                                {d}
                              </span>
                            ))}
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Sticky plate */}
          <div className="hidden lg:block">
            <div className="sticky top-[18vh]">
              <div className="relative aspect-4/5 overflow-hidden bg-[var(--panel)]">
                {process.map((s, i) => (
                  <div
                    key={s.id}
                    className="absolute inset-0 transition-opacity duration-700 ease-[var(--ease)]"
                    style={{ opacity: i === active ? 1 : 0 }}
                    aria-hidden={i !== active}
                  >
                    <Plate seed={`step-${s.id}`} hues={s.hues} variant="field" alt="" className="size-full object-cover" />
                  </div>
                ))}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/85 to-transparent p-5 pt-16">
                  <span className="u-display text-[1.6rem] leading-none">{process[active].title}</span>
                  <span className="u-num text-[2.6rem] text-[color:var(--signal)]">{process[active].id}</span>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-5 flex gap-1.5" aria-hidden>
                {process.map((s, i) => (
                  <span
                    key={s.id}
                    className="h-px flex-1 origin-left transition-[background-color,transform] duration-600"
                    style={{
                      background: i <= active ? "var(--signal)" : "var(--rule)",
                      transform: `scaleY(${i === active ? 3 : 1})`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
