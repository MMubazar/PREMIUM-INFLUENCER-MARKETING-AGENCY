"use client";

import { useRef } from "react";

const ROWS = [
  { words: ["Creators", "Culture", "Campaigns", "Influence"], dir: "normal" as const, speed: 34 },
  { words: ["Storytelling", "Impact", "Attention", "Conversation"], dir: "reverse" as const, speed: 44 },
];

/** Two counter-running rows. Hover slows and tints the row under the cursor. */
export function Marquee() {
  return (
    <section aria-label="What we work in" className="overflow-hidden border-y border-[var(--rule)] py-7 md:py-9">
      {ROWS.map((row, i) => (
        <Row key={i} {...row} bordered={i > 0} />
      ))}
    </section>
  );
}

function Row({
  words, dir, speed, bordered,
}: { words: string[]; dir: "normal" | "reverse"; speed: number; bordered: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const items = [...words, ...words, ...words, ...words];

  return (
    <div
      className={bordered ? "mt-5 border-t border-[var(--rule)] pt-5 md:mt-7 md:pt-7" : ""}
      onPointerEnter={() => track.current?.style.setProperty("animation-play-state", "paused")}
      onPointerLeave={() => track.current?.style.setProperty("animation-play-state", "running")}
      data-cursor="explore"
    >
      <div className="flex overflow-hidden">
        <div
          ref={track}
          className="u-marquee-track flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16"
          style={{
            animation: `u-marquee ${speed}s linear infinite`,
            animationDirection: dir,
            width: "max-content",
          }}
        >
          {items.map((w, i) => (
            <span key={i} className="group flex shrink-0 items-center gap-10 md:gap-16">
              <span className="u-display text-[clamp(2rem,6.4vw,5.2rem)] leading-none text-[color:var(--bone)] transition-colors duration-500 hover:text-[color:var(--signal)]">
                {w}
              </span>
              <span className="size-2 shrink-0 rounded-full bg-[var(--signal)]" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
