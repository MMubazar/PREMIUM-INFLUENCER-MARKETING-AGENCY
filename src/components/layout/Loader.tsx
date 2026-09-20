"use client";

import { useEffect, useRef } from "react";
import { gsap, ensureGsap, reduced } from "@/lib/motion";
import { Logo } from "@/components/visual/Logo";

/**
 * Shown on the first paint of a session and, in a much shorter form, on
 * subsequent page loads within it. The parent unmounts this once `onDone`
 * fires, so it holds no state of its own.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    ensureGsap();

    let seen = false;
    try { seen = Boolean(sessionStorage.getItem("hs-visited")); } catch {}

    if (reduced()) {
      const id = requestAnimationFrame(onDone);
      return () => cancelAnimationFrame(id);
    }

    const counter = { v: 0 };
    const tl = gsap.timeline({ onComplete: onDone });

    tl.to(counter, {
      v: 100,
      duration: seen ? 0.45 : 1.05,
      ease: "power2.inOut",
      onUpdate: () => {
        const v = Math.round(counter.v);
        if (num.current) num.current.textContent = String(v).padStart(3, "0");
        if (bar.current) bar.current.style.transform = `scaleX(${counter.v / 100})`;
      },
    }).to(
      root.current,
      { yPercent: -100, duration: seen ? 0.55 : 0.72, ease: "power4.inOut" },
      "+=0.08",
    );

    return () => { tl.kill(); };
  }, [onDone]);

  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[500] flex flex-col justify-between bg-[var(--ink)] px-[var(--gutter)] py-8"
    >
      <div className="flex items-start justify-between">
        <Logo className="text-[1.5rem]" />
        <span className="u-meta">Loading</span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <p className="u-display text-[clamp(1.6rem,5vw,3rem)] leading-[0.9] text-[color:var(--bone)]">
          Creators.
          <br />
          Culture.
          <br />
          Campaigns.
        </p>
        <span ref={num} className="u-num text-[clamp(3.5rem,16vw,11rem)] text-[color:var(--bone)]">000</span>
      </div>

      <div className="mt-8 h-px w-full bg-[var(--rule)]">
        <div ref={bar} className="h-px origin-left bg-[var(--signal)]" style={{ transform: "scaleX(0)" }} />
      </div>
    </div>
  );
}
