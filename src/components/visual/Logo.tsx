import { site } from "@/data/site";

/** Wordmark. The dot is the only place the accent appears in the chrome. */
export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span
      className={`u-display inline-flex items-baseline leading-none ${className}`}
      style={{ fontStretch: "118%", letterSpacing: "-0.04em" }}
    >
      {compact ? site.name.slice(0, 1) : site.name}
      <span className="ml-[0.08em] inline-block size-[0.16em] rounded-full bg-[var(--signal)] align-baseline" aria-hidden />
    </span>
  );
}
