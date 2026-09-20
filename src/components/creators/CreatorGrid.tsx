"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CreatorCard } from "@/components/creators/CreatorCard";
import { CreatorFilters } from "@/components/creators/CreatorFilters";
import { CreatorModal } from "@/components/creators/CreatorModal";
import { creators, creatorCategories, type Creator } from "@/data/creators";
import { useReducedMotion } from "@/lib/hooks";

export function CreatorGrid() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<Creator | null>(null);
  const noMotion = useReducedMotion();

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: creators.length };
    for (const cat of creatorCategories) c[cat] = creators.filter((x) => x.category === cat).length;
    return c;
  }, []);

  const list = useMemo(
    () => (filter === "All" ? creators : creators.filter((c) => c.category === filter)),
    [filter],
  );

  return (
    <>
      <div className="flex flex-col gap-6 border-b border-[var(--rule)] pb-7 md:flex-row md:items-center md:justify-between">
        <CreatorFilters
          options={["All", ...creatorCategories]}
          value={filter}
          onChange={setFilter}
          counts={counts}
        />
        <p className="shrink-0 text-[0.75rem] uppercase tracking-[0.12em] text-[color:var(--grey)]" aria-live="polite">
          {list.length} {list.length === 1 ? "creator" : "creators"}
        </p>
      </div>

      {list.length === 0 ? (
        <div className="py-24 text-center">
          <p className="u-display u-d3">Nothing here yet</p>
          <p className="u-body mx-auto mt-4">Try another category, or tell us who you are looking for.</p>
          <button
            type="button"
            onClick={() => setFilter("All")}
            className="mt-7 rounded-full border border-[var(--rule-strong)] px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.11em] transition-colors hover:border-[var(--signal)] hover:text-[color:var(--signal)]"
          >
            Show every creator
          </button>
        </div>
      ) : (
        <motion.ul layout={!noMotion} className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-14 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((c, i) => (
              <motion.li
                key={c.id}
                layout={!noMotion}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, delay: noMotion ? 0 : Math.min(i, 8) * 0.035, ease: [0.22, 1, 0.36, 1] }}
              >
                <CreatorCard creator={c} onOpen={setOpen} index={i} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}

      <CreatorModal creator={open} onClose={() => setOpen(null)} />
    </>
  );
}
