"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { gsap, ensureGsap, reduced, finePointer } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { FloatingCard, MetricPlate } from "@/components/hero/FloatingCard";
import { creators } from "@/data/creators";
import { useIsDesktop, useReducedMotion } from "@/lib/hooks";

const HeroObject = dynamic(() => import("@/components/hero/HeroObject"), { ssr: false });

const cast = [
  creators.find((c) => c.slug === "lina-okafor")!,
  creators.find((c) => c.slug === "noor-adeel")!,
  creators.find((c) => c.slug === "dex-oyelaran")!,
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktop();
  const noMotion = useReducedMotion();

  /* --- Page-load choreography: one orchestrated sequence, then it stops. --- */
  useEffect(() => {
    ensureGsap();
    const scope = root.current;
    if (!scope) return;

    const ctx = gsap.context(() => {
      if (reduced()) {
        gsap.set("[data-hero]", { clearProps: "all", opacity: 1 });
        return;
      }

      const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line] > span");
      gsap.set(lines, { yPercent: 112 });
      gsap.set("[data-hero='rule']", { scaleX: 0 });
      gsap.set("[data-hero='status']", { opacity: 0, y: 10 });
      gsap.set("[data-hero='card']", { opacity: 0, y: 46, scale: 0.94 });
      gsap.set("[data-hero='plate']", { opacity: 0, x: 26 });
      gsap.set("[data-hero='cta']", { opacity: 0, y: 22 });
      gsap.set("[data-hero='object']", { opacity: 0 });

      const play = () => {
        // Roughly two seconds end to end: long enough to read as choreography,
        // short enough that the CTA is on screen before anyone has to wait.
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.to("[data-hero='status']", { opacity: 1, y: 0, duration: 0.5 })
          .to("[data-hero='rule']", { scaleX: 1, duration: 0.8, ease: "power3.inOut" }, "-=0.4")
          .to(lines, { yPercent: 0, duration: 0.95, stagger: 0.07 }, "-=0.66")
          .to("[data-hero='object']", { opacity: 1, duration: 1.4, ease: "power2.out" }, "-=0.85")
          .to("[data-hero='card']", { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.08 }, "-=1.05")
          .to("[data-hero='plate']", { opacity: 1, x: 0, duration: 0.6, stagger: 0.07 }, "-=0.62")
          .to("[data-hero='cta']", { opacity: 1, y: 0, duration: 0.6, stagger: 0.07 }, "-=0.5");
      };

      if ((window as unknown as { __hsReady?: boolean }).__hsReady) play();
      else window.addEventListener("hs:ready", play, { once: true });
    }, scope);

    return () => ctx.revert();
  }, []);

  /* --- Pointer parallax on the card layer only. Desktop, fine pointer only. --- */
  useEffect(() => {
    const el = layer.current;
    if (!el || reduced() || !finePointer() || !desktop) return;
    const xTo = gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      xTo((e.clientX / window.innerWidth - 0.5) * -34);
      yTo((e.clientY / window.innerHeight - 0.5) * -22);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [desktop]);

  return (
    <section
      ref={root}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-9 pt-[5.75rem] md:pb-14 md:pt-[8rem]"
    >
      {/* 3D field — large fine-pointer screens only, never load-blocking */}
      {desktop && !noMotion && (
        <div
          data-hero="object"
          aria-hidden
          className="pointer-events-none absolute right-[-14%] top-1/2 h-[40rem] w-[46rem] -translate-y-1/2 opacity-0"
        >
          <HeroObject />
        </div>
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full opacity-40 blur-[140px]"
        style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--signal) 55%, transparent), transparent 70%)" }}
      />

      <div className="u-shell relative">
        <p data-hero="status" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.72rem] uppercase tracking-[0.13em] text-[color:var(--grey)]">
          <span className="flex items-center gap-2 text-[color:var(--bone)]">
            <span className="u-live-dot" aria-hidden />
            Three campaigns in market
          </span>
          <span className="hidden sm:inline">Influencer marketing, since 2017</span>
          <span className="hidden lg:inline">New York · London · Dubai</span>
        </p>
        <div data-hero="rule" className="mt-5 h-px origin-left bg-[var(--rule)]" />
      </div>

      {/* Headline + composition */}
      <div className="u-shell relative mt-10 flex-1 md:mt-0 md:flex md:items-center">
        <h1 id="hero-heading" className="u-display u-d1 relative z-10 w-full">
          <span data-hero-line className="u-line-mask"><span className="block">We make</span></span>
          <span data-hero-line className="u-line-mask"><span className="block md:pl-[8vw]">people</span></span>
          <span data-hero-line className="u-line-mask"><span className="block md:pl-[3vw]">talk about</span></span>
          <span data-hero-line className="u-line-mask">
            <span className="block md:pl-[14vw]">
              brands
              <span className="ml-[0.06em] inline-block size-[0.12em] translate-y-[-0.08em] rounded-full bg-[var(--signal)] align-baseline" aria-hidden />
              <span className="sr-only">.</span>
            </span>
          </span>
        </h1>

        {/*
          Desktop composition: a single live rail pinned to the right edge plus
          one floating metric. Three elements, not a scatter — the headline is
          the hero and everything else stays out of its way.
        */}
        <div ref={layer} className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="absolute right-[var(--gutter)] top-1/2 flex w-[13.5rem] -translate-y-1/2 flex-col gap-4">
            <div data-hero="card" className="rotate-[2deg]">
              <FloatingCard creator={cast[0]} className="w-full" />
            </div>
            <div data-hero="plate">
              <MetricPlate label="Campaign reach, 90 days" value="2.4M+" note="Midnight Drop, six markets" />
            </div>
          </div>

          <div data-hero="plate" className="absolute right-[28%] top-[4%] w-[10.5rem]">
            <MetricPlate label="Interactions" value="+82K" note="last seven days" />
          </div>
        </div>
      </div>

      {/* Mobile / tablet composition — a touch strip instead of floating chrome */}
      <div className="u-shell relative mt-10 lg:hidden">
        <div className="-mx-[var(--gutter)] flex gap-3 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" data-cursor="drag">
          {cast.map((c) => (
            <div key={c.id} data-hero="card" className="shrink-0">
              <FloatingCard creator={c} className="w-[11.5rem] xs:w-[13rem]" />
            </div>
          ))}
          <div data-hero="plate" className="w-[11.5rem] shrink-0 xs:w-[13rem]">
            <MetricPlate label="Campaign reach, 90 days" value="2.4M+" note="Midnight Drop, six markets" />
          </div>
        </div>
      </div>

      {/* Foot */}
      <div className="u-shell relative mt-10 md:mt-12">
        <div className="flex flex-col gap-7 border-t border-[var(--rule)] pt-7 md:flex-row md:items-center md:justify-between">
          <p data-hero="cta" className="u-lead order-2 max-w-[38ch] text-[0.98rem] text-[color:var(--bone-dim)] md:order-1 md:text-[clamp(1.12rem,1.15vw+0.9rem,1.6rem)]">
            An influencer marketing agency that builds campaigns people repeat to each other,
            then measures the thing you actually sell.
          </p>

          <div className="order-1 flex flex-wrap items-center gap-3 md:order-2">
            <span data-hero="cta">
              <Button href="/work">Explore our work</Button>
            </span>
            <span data-hero="cta">
              <Button href="/contact" variant="outline">Start a campaign</Button>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
