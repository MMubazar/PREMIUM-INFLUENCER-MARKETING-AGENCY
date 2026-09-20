"use client";

import { useEffect, useRef } from "react";
import { gsap, ensureGsap, reduced, finePointer } from "@/lib/motion";

/** Wraps any interactive element and pulls it gently toward the cursor. */
export function MagneticButton({
  children,
  strength = 0.32,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    ensureGsap();
    const el = ref.current;
    if (!el || reduced() || !finePointer()) return;

    const inner = el.firstElementChild as HTMLElement | null;
    const xTo = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });
    const ixTo = inner && gsap.quickTo(inner, "x", { duration: 0.75, ease: "power3.out" });
    const iyTo = inner && gsap.quickTo(inner, "y", { duration: 0.75, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const dx = e.clientX - (b.left + b.width / 2);
      const dy = e.clientY - (b.top + b.height / 2);
      xTo(dx * strength);
      yTo(dy * strength);
      ixTo?.(dx * strength * 0.4);
      iyTo?.(dy * strength * 0.4);
    };
    const leave = () => { xTo(0); yTo(0); ixTo?.(0); iyTo?.(0); };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);

  return (
    <span ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </span>
  );
}
