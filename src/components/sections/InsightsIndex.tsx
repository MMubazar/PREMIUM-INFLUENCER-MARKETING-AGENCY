"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plate } from "@/components/visual/Plate";
import { CreatorFilters } from "@/components/creators/CreatorFilters";
import { insights, insightCategories } from "@/data/insights";
import { formatDate } from "@/lib/utils";
import { useReducedMotion } from "@/lib/hooks";

export function InsightsIndex() {
  const [filter, setFilter] = useState("All");
  const noMotion = useReducedMotion();

  const list = useMemo(
    () => (filter === "All" ? insights : insights.filter((i) => i.category === filter)),
    [filter],
  );

  return (
    <>
      <div className="flex flex-col gap-5 border-b border-[var(--rule)] pb-7 md:flex-row md:items-center md:justify-between">
        <CreatorFilters options={[...insightCategories]} value={filter} onChange={setFilter} />
        <p className="shrink-0 text-[0.75rem] uppercase tracking-[0.12em] text-[color:var(--grey)]" aria-live="polite">
          {list.length} {list.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      {list.length === 0 ? (
        <div className="py-24 text-center">
          <p className="u-display u-d3">Nothing here yet</p>
          <p className="u-body mx-auto mt-4">Try another category.</p>
        </div>
      ) : (
        <motion.ul layout={!noMotion} className="mt-4 border-t border-[var(--rule)]">
          <AnimatePresence mode="popLayout">
            {list.map((a, i) => (
              <motion.li
                key={a.id}
                layout={!noMotion}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: noMotion ? 0 : Math.min(i, 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-[var(--rule)]"
              >
                <Link href={`/insights/${a.slug}`} className="group grid gap-5 py-8 md:grid-cols-[9rem_minmax(0,1fr)_14rem] md:items-start md:gap-10 md:py-10" data-cursor="view">
                  <p className="u-meta text-[0.6rem] md:pt-2">
                    <span className="text-[color:var(--signal)]">{a.category}</span>
                    <span className="ml-3">{a.readingTime} min</span>
                  </p>

                  <div>
                    <h2 className="text-[clamp(1.3rem,2.7vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.025em] transition-colors duration-500 group-hover:text-[color:var(--signal)]">
                      {a.title}
                    </h2>
                    <p className="u-body mt-3 max-w-[54ch] text-[0.92rem]">{a.standfirst}</p>
                    <p className="mt-4 text-[0.74rem] text-[color:var(--grey)]">
                      {a.author} · {formatDate(a.date)}
                    </p>
                  </div>

                  <div className="aspect-3/2 overflow-hidden bg-[var(--panel)] md:aspect-4/3">
                    <Plate
                      seed={a.slug}
                      hues={a.hues}
                      variant={(["strata", "field", "aperture"] as const)[i % 3]}
                      alt=""
                      className="size-full object-cover transition-transform duration-[1000ms] ease-[var(--ease)] group-hover:scale-[1.06]"
                    />
                  </div>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </>
  );
}
