"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, ensureGsap, reduced } from "@/lib/motion";

/** Lenis, wired into GSAP's ticker so ScrollTrigger stays in step. */
export function SmoothScroll() {
  useEffect(() => {
    ensureGsap();
    if (reduced()) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Anchor links keep working under smooth scroll
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -80 });
    };
    document.addEventListener("click", onClick);

    // Pin positions depend on final layout: recheck once fonts have settled and
    // once the loader has handed the stage over.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("hs:ready", refresh);
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});
    const settle = window.setTimeout(refresh, 1400);

    return () => {
      window.removeEventListener("hs:ready", refresh);
      window.removeEventListener("load", refresh);
      window.clearTimeout(settle);
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
