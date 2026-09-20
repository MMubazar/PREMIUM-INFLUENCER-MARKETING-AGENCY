"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";
import { CreatorCard } from "@/components/creators/CreatorCard";
import { CreatorModal } from "@/components/creators/CreatorModal";
import { TextLink } from "@/components/ui/Button";
import { creators, type Creator } from "@/data/creators";

/**
 * Drag-scrollable creator rail. Native overflow scrolling does the work, so it
 * behaves correctly with touch, trackpads, keyboard and screen readers; pointer
 * drag is an enhancement layered on top.
 */
export function CreatorRail() {
  const rail = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Creator | null>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const featured = creators.slice(0, 10);

  const down = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !rail.current) return;
    drag.current = { x: e.clientX, left: rail.current.scrollLeft };
  };
  const move = (e: React.PointerEvent) => {
    if (!drag.current || !rail.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) setDragging(true);
    rail.current.scrollLeft = drag.current.left - dx;
  };
  const up = () => { drag.current = null; setTimeout(() => setDragging(false), 40); };

  return (
    <section aria-labelledby="creators-heading" className="u-bay border-b border-[var(--rule)]">
      <div className="u-shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <TextReveal
            as="h2"
            id="creators-heading"
            className="u-display u-d2"
            lines={["The people", "behind the", "influence."]}
          />
          <Reveal variant="up" delay={0.2}>
            <div className="max-w-[34ch]">
              <p className="u-body text-[0.95rem]">
                A hundred and fifty creators across nine cities, vetted on the things that predict
                performance rather than the number in their bio.
              </p>
              <TextLink href="/creators" className="mt-6">See the full roster</TextLink>
            </div>
          </Reveal>
        </div>
      </div>

      <div
        ref={rail}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
        data-cursor="drag"
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 md:mt-16 md:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ cursor: dragging ? "grabbing" : undefined }}
        tabIndex={0}
        role="region"
        aria-label="Creator roster, scrollable"
      >
        {featured.map((c, i) => (
          <div key={c.id} className="w-[62vw] shrink-0 snap-start sm:w-[38vw] lg:w-[21rem]">
            <CreatorCard creator={c} onOpen={(cr) => { if (!dragging) setOpen(cr); }} index={i} />
          </div>
        ))}
        <div className="flex w-[62vw] shrink-0 items-center sm:w-[38vw] lg:w-[21rem]">
          <Link href="/creators" className="group flex size-full flex-col justify-between border border-[var(--rule)] p-6 transition-colors duration-500 hover:border-[var(--signal)]">
            <span className="u-meta">Roster</span>
            <span className="u-display text-[clamp(1.6rem,3vw,2.2rem)] leading-[0.95]">
              And 140
              <br />
              more
            </span>
            <span className="u-meta text-[color:var(--signal)]">Open the full list</span>
          </Link>
        </div>
      </div>

      <CreatorModal creator={open} onClose={() => setOpen(null)} />
    </section>
  );
}
