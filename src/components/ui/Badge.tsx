import { cn } from "@/lib/utils";

export function Badge({
  children, className, tone = "quiet",
}: { children: React.ReactNode; className?: string; tone?: "quiet" | "signal" | "line" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.12em]",
        tone === "signal" && "bg-[var(--signal)] text-[color:var(--signal-ink)]",
        tone === "quiet" && "bg-white/8 text-[color:var(--bone-dim)] [.on-paper_&]:bg-black/8 [.on-paper_&]:text-black/60",
        tone === "line" && "border border-[var(--rule-strong)] text-[color:var(--bone-dim)]",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Index marker. Used only where content is genuinely a sequence. */
export function Marker({ n, className }: { n: string; className?: string }) {
  return (
    <span className={cn("u-num text-[0.78rem] tabular-nums text-[color:var(--signal)]", className)}>{n}</span>
  );
}
