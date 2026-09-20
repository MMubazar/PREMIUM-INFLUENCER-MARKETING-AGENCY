"use client";

import Link from "next/link";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "signal" | "quiet";

const base =
  "group relative inline-flex items-center gap-3 overflow-hidden whitespace-nowrap rounded-full px-7 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-500 ease-[var(--ease)] disabled:cursor-not-allowed disabled:opacity-45";

const variants: Record<Variant, string> = {
  solid: "bg-[var(--bone)] text-[color:var(--ink)] hover:text-[color:var(--bone)]",
  outline:
    "border border-[var(--rule-strong)] text-[color:var(--bone)] hover:text-[color:var(--ink)] [.on-paper_&]:border-black/25 [.on-paper_&]:text-[color:var(--ink)] [.on-paper_&]:hover:text-[color:var(--bone)]",
  signal: "bg-[var(--signal)] text-[color:var(--signal-ink)] hover:text-[color:var(--bone)]",
  quiet: "px-0 py-1 text-[color:var(--grey)] hover:text-[color:var(--bone)]",
};

const fills: Record<Variant, string> = {
  solid: "bg-[var(--signal)]",
  outline: "bg-[var(--bone)] [.on-paper_&]:bg-[var(--ink)]",
  signal: "bg-[var(--ink)]",
  quiet: "",
};

function Inner({ children, variant, arrow }: { children: React.ReactNode; variant: Variant; arrow: boolean }) {
  return (
    <>
      {variant !== "quiet" && (
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[var(--ease)] group-hover:scale-y-100",
            fills[variant],
          )}
        />
      )}
      <span className="relative z-10">{children}</span>
      {arrow && (
        <svg viewBox="0 0 22 10" className="relative z-10 h-[9px] w-[22px] overflow-visible" aria-hidden>
          <g className="transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-[6px]">
            <path d="M0 5h20" stroke="currentColor" strokeWidth="1.6" />
            <path d="M15.5 0.5 20 5l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </g>
        </svg>
      )}
    </>
  );
}

export function Button({
  children,
  href,
  variant = "solid",
  arrow = true,
  magnetic = true,
  className,
  ...rest
}: {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  arrow?: boolean;
  magnetic?: boolean;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const content = <Inner variant={variant} arrow={arrow}>{children}</Inner>;
  const cls = cn(base, variants[variant], className);

  const el = href ? (
    <Link href={href} className={cls}>{content}</Link>
  ) : (
    <button className={cls} {...rest}>{content}</button>
  );

  return magnetic ? <MagneticButton>{el}</MagneticButton> : el;
}

/** Text link with a rule that draws in from the left. */
export function TextLink({
  href, children, className,
}: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center gap-2 pb-1 text-[0.82rem] font-semibold uppercase tracking-[0.1em]",
        className,
      )}
    >
      <span>{children}</span>
      <svg viewBox="0 0 18 8" className="h-2 w-[18px]" aria-hidden>
        <g className="transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-[5px]">
          <path d="M0 4h16" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12.5 0.5 16 4l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </g>
      </svg>
      <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease)] group-hover:scale-x-100" />
    </Link>
  );
}
