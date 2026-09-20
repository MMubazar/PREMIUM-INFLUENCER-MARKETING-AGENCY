"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CampaignCard } from "@/components/campaigns/CampaignCard";
import { CreatorFilters } from "@/components/creators/CreatorFilters";
import { campaigns, campaignCategories } from "@/data/campaigns";
import { useReducedMotion } from "@/lib/hooks";

export function WorkIndex() {
  const [filter, setFilter] = useState("All");
  const noMotion = useReducedMotion();

  const list = useMemo(
    () => (filter === "All" ? campaigns : campaigns.filter((c) => c.category === filter)),
    [filter],
  );

  return (
    <>
      <div className="flex flex-col gap-5 border-b border-[var(--rule)] pb-7 md:flex-row md:items-center md:justify-between">
        <CreatorFilters options={campaignCategories} value={filter} onChange={setFilter} />
        <p className="shrink-0 text-[0.75rem] uppercase tracking-[0.12em] text-[color:var(--grey)]" aria-live="polite">
          {list.length} {list.length === 1 ? "campaign" : "campaigns"}
        </p>
      </div>

      {list.length === 0 ? (
        <div className="py-24 text-center">
          <p className="u-display u-d3">Nothing here yet</p>
          <p className="u-body mx-auto mt-4">Try another category.</p>
        </div>
      ) : (
        <motion.ul layout={!noMotion} className="mt-12 grid gap-x-6 gap-y-16 md:mt-16 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((c, i) => (
              <motion.li
                key={c.id}
                layout={!noMotion}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.55, delay: noMotion ? 0 : Math.min(i, 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={i % 3 === 0 ? "md:col-span-2" : ""}
              >
                <CampaignCard campaign={c} size={i % 3 === 0 ? "lg" : "md"} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </>
  );
}
