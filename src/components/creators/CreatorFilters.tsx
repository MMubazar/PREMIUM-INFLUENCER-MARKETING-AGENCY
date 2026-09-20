"use client";

import { cn } from "@/lib/utils";

export function CreatorFilters({
  options, value, onChange, counts,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  counts?: Record<string, number>;
}) {
  return (
    <div role="group" aria-label="Filter creators by category" className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = value === o;
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            aria-pressed={active}
            className={cn(
              "relative overflow-hidden rounded-full border px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.11em] transition-colors duration-400",
              active
                ? "border-[var(--signal)] bg-[var(--signal)] text-[color:var(--signal-ink)]"
                : "border-[var(--rule)] text-[color:var(--grey)] hover:border-[var(--rule-strong)] hover:text-[color:var(--bone)]",
            )}
          >
            {o}
            {counts?.[o] !== undefined && (
              <span className={cn("ml-2 tabular-nums", active ? "text-[color:var(--signal-ink)] opacity-70" : "text-[color:var(--grey)]")}>
                {counts[o]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
