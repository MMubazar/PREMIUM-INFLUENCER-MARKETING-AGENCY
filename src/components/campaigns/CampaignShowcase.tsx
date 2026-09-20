"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, ensureGsap } from "@/lib/motion";
import { Plate } from "@/components/visual/Plate";
import { TextReveal } from "@/components/animations/TextReveal";
import { campaigns } from "@/data/campaigns";

/**
 * Cinematic horizontal scroll. Pinned and scrubbed on large screens; on small
 * screens and under reduced-motion it is a plain snap carousel you can swipe.
 */
export function CampaignShowcase() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const featured = campaigns.slice(0, 5);

  useEffect(() => {
    ensureGsap();
    const sec = section.current;
    const tr = track.current;
    if (!sec || !tr) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => tr.scrollWidth - window.innerWidth + 80;

      const tween = gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          pinType: "fixed",
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const n = Math.min(featured.length, Math.floor(self.progress * featured.length) + 1);
            if (counter.current) counter.current.textContent = String(n).padStart(2, "0");
          },
        },
      });

      // Panels lift slightly as they cross the middle of the screen
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", tr);
      panels.forEach((p) => {
        gsap.fromTo(
          p.querySelector("[data-panel-art]"),
          { scale: 1.12 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: p, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          },
        );
      });

      return () => { tween.scrollTrigger?.kill(); tween.kill(); };
    });

    return () => { mm.revert(); ScrollTrigger.refresh(); };
  }, [featured.length]);

  return (
    <section aria-labelledby="work-heading" className="border-b border-[var(--rule)]">
      <div ref={section} className="relative flex flex-col lg:h-[100svh] lg:overflow-hidden">
        <div className="u-shell shrink-0 pt-[var(--bay)] lg:pb-8 lg:pt-[6.5rem]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <TextReveal
              as="h2"
              id="work-heading"
              className="u-display u-d2 lg:text-[clamp(2rem,4.4vw,3.6rem)]"
              lines={["Campaigns", "that moved people."]}
            />
            <div className="flex items-center gap-5 pb-1">
              <p className="u-num text-[0.9rem] text-[color:var(--grey)]">
                <span ref={counter} className="text-[color:var(--bone)]">01</span>
                <span> / {String(featured.length).padStart(2, "0")}</span>
              </p>
              <Link href="/work" className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[color:var(--grey)] transition-colors hover:text-[color:var(--bone)]">
                All work
              </Link>
            </div>
          </div>
        </div>

        <div
          ref={track}
          data-cursor="drag"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-[var(--bay)] md:gap-8 lg:flex-1 lg:items-center lg:snap-none lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {featured.map((c, i) => (
            <article
              key={c.id}
              data-panel
              className="w-[80vw] shrink-0 snap-start sm:w-[62vw] lg:w-[36vw] xl:w-[32vw]"
            >
              <Link href={`/work/${c.slug}`} className="group block" data-cursor="view">
                <div className="relative aspect-4/3 overflow-hidden bg-[var(--panel)]">
                  <div data-panel-art className="size-full">
                    <Plate
                      seed={c.slug}
                      hues={c.hues}
                      src={c.image}
                      variant={i % 2 ? "strata" : "aperture"}
                      alt={`Generated key art for the ${c.title} campaign`}
                      className="size-full object-cover"
                    />
                  </div>
                  <span className="u-num absolute left-4 top-4 text-[0.78rem] text-[color:var(--bone)]/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-6">
                  <div className="min-w-0">
                    <h3 className="u-display text-[clamp(1.35rem,2.3vw,1.95rem)] leading-[0.95] transition-colors duration-500 group-hover:text-[color:var(--signal)]">
                      {c.title}
                    </h3>
                    <p className="mt-2 truncate text-[0.74rem] uppercase tracking-[0.11em] text-[color:var(--grey)]">
                      {c.client} · {c.category}
                    </p>
                  </div>
                  <ul className="hidden shrink-0 gap-5 sm:flex">
                    {c.metrics.slice(0, 2).map((m) => (
                      <li key={m.label} className="text-right">
                        <span className="u-num block text-[1.05rem]">{m.value}</span>
                        <span className="u-meta mt-1 block text-[0.52rem]">{m.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="u-body mt-3 line-clamp-2 max-w-[44ch] text-[0.86rem] lg:hidden">{c.summary}</p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
