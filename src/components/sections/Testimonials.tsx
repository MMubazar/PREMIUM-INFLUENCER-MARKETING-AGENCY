"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plate } from "@/components/visual/Plate";
import { testimonials } from "@/data/testimonials";
import { useReducedMotion } from "@/lib/hooks";

export function Testimonials() {
  const [i, setI] = useState(0);
  const noMotion = useReducedMotion();
  const t = testimonials[i];
  const go = (d: number) => setI((v) => (v + d + testimonials.length) % testimonials.length);

  return (
    <section aria-labelledby="says-heading" className="u-bay border-b border-[var(--rule)]">
      <div className="u-shell">
        <h2 id="says-heading" className="u-meta">What clients say</h2>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-16">
          <div className="relative min-h-[20rem] sm:min-h-[17rem]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={t.id}
                initial={noMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={noMotion ? undefined : { opacity: 0, y: -18 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="u-serif text-[clamp(1.5rem,3.6vw,3rem)] leading-[1.14] tracking-[-0.02em] text-[color:var(--bone)]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-8 flex flex-wrap items-center gap-4">
                  <span className="size-12 shrink-0 overflow-hidden rounded-full">
                    <Plate seed={`t-${t.id}`} hues={t.hues} variant="field" alt="" className="size-full object-cover" />
                  </span>
                  <span>
                    <cite className="block not-italic text-[0.95rem] font-semibold">{t.name}</cite>
                    <span className="text-[0.82rem] text-[color:var(--grey)]">
                      {t.role}, {t.company}
                    </span>
                  </span>
                  <span className="ml-auto text-[0.72rem] uppercase tracking-[0.12em] text-[color:var(--grey)]">
                    {t.campaign}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="flex items-end justify-between gap-4 lg:flex-col lg:items-start lg:justify-end">
            <p className="u-num text-[0.85rem] text-[color:var(--grey)]">
              <span className="text-[color:var(--bone)]">{String(i + 1).padStart(2, "0")}</span>
              <span> / {String(testimonials.length).padStart(2, "0")}</span>
            </p>
            <div className="flex gap-2">
              <NavBtn dir={-1} onClick={() => go(-1)} />
              <NavBtn dir={1} onClick={() => go(1)} />
            </div>
          </div>
        </div>

        <p className="mt-10 text-[0.72rem] text-[color:var(--grey)]">
          Sample testimonials written for this demo build.
        </p>
      </div>
    </section>
  );
}

function NavBtn({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 1 ? "Next testimonial" : "Previous testimonial"}
      className="group grid size-12 place-items-center rounded-full border border-[var(--rule-strong)] transition-colors duration-400 hover:border-[var(--signal)] hover:bg-[var(--signal)]"
    >
      <svg viewBox="0 0 18 8" className={`h-2 w-[18px] ${dir === -1 ? "rotate-180" : ""}`} aria-hidden>
        <g className="transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-1">
          <path d="M0 4h16" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12.5 0.5 16 4l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </g>
      </svg>
    </button>
  );
}
