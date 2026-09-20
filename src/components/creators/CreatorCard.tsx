"use client";

import { Portrait } from "@/components/visual/Portrait";
import { PlatformIcon, platformLabel } from "@/components/visual/PlatformIcon";
import { compact } from "@/lib/utils";
import type { Creator } from "@/data/creators";

export function CreatorCard({
  creator, onOpen, index = 0,
}: { creator: Creator; onOpen: (c: Creator) => void; index?: number }) {
  return (
    <article className="group relative">
      <button
        type="button"
        onClick={() => onOpen(creator)}
        data-cursor="view"
        aria-label={`Open profile for ${creator.name}`}
        className="block w-full text-left"
      >
        <div className="relative aspect-4/5 overflow-hidden bg-[var(--panel)]">
          <Portrait
            seed={creator.slug}
            hues={creator.hues}
            src={creator.image}
            alt={`Generated portrait representing ${creator.name}`}
            className="size-full object-cover transition-transform duration-[900ms] ease-[var(--ease)] group-hover:scale-[1.05]"
          />

          {/* Metrics overlay — always legible on touch, revealed on hover */}
          <div className="absolute inset-x-0 bottom-0 translate-y-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4 pt-12 opacity-100 transition-all duration-600 ease-[var(--ease)] md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            <dl className="flex items-end justify-between gap-3">
              <div>
                <dt className="u-meta text-[0.58rem]">Followers</dt>
                <dd className="u-num mt-1 text-[1.3rem]">{compact(creator.followers)}</dd>
              </div>
              <div className="text-right">
                <dt className="u-meta text-[0.58rem]">Engagement</dt>
                <dd className="u-num mt-1 text-[1.3rem] text-[color:var(--signal)]">{creator.engagement}%</dd>
              </div>
            </dl>
          </div>

          <span className="absolute left-3 top-3 bg-black/65 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm">
            {creator.category}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 pt-4">
          <div className="min-w-0">
            <h3 className="truncate text-[1.05rem] font-semibold tracking-[-0.015em]">{creator.name}</h3>
            <p className="mt-0.5 truncate text-[0.82rem] text-[color:var(--grey)]">
              {creator.handle} · {creator.city}
            </p>
          </div>
          <ul className="flex shrink-0 gap-2 pt-1 text-[color:var(--grey)]">
            {creator.platforms.map((p, i) => (
              <li
                key={p}
                className="transition-[transform,color] duration-500 ease-[var(--ease)] group-hover:-translate-y-0.5 group-hover:text-[color:var(--bone)]"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <PlatformIcon platform={p} className="size-[15px]" />
                <span className="sr-only">{platformLabel[p]}</span>
              </li>
            ))}
          </ul>
        </div>
      </button>
      <span className="sr-only">Card {index + 1}</span>
    </article>
  );
}
