"use client";

import { useEffect, useRef } from "react";
import { gsap, ensureGsap, reduced } from "@/lib/motion";

type Variant = "up" | "mask" | "blur" | "scale" | "wipe";

/**
 * Entrance reveal.
 *
 * The observed element and the animated element are deliberately different: a
 * clip-path of `inset(100%)` collapses an element's intersection rectangle to
 * zero, so an observer watching the clipped node itself would never fire. The
 * outer node keeps its layout box and does the watching; the inner node moves.
 *
 * One observer per element, disconnected after firing, so a page with two
 * hundred revealed items costs nothing on scroll.
 */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 1,
  className = "",
  as = "div",
  amount = 0.15,
}: {
  children: React.ReactNode;
  variant?: Variant;
  delay?: number;
  duration?: number;
  className?: string;
  as?: React.ElementType;
  amount?: number;
}) {
  const Tag = as as unknown as "div";
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsap();
    const host = outer.current;
    const el = inner.current;
    if (!host || !el) return;

    if (reduced()) {
      gsap.set(el, { clearProps: "all" });
      return;
    }

    const from: gsap.TweenVars =
      variant === "up"
        ? { y: 36, opacity: 0 }
        : variant === "mask"
          ? { clipPath: "inset(100% 0% 0% 0%)", y: 20 }
          : variant === "blur"
            ? { opacity: 0, filter: "blur(12px)", y: 14 }
            : variant === "scale"
              ? { opacity: 0, scale: 1.05 }
              : { clipPath: "inset(0% 100% 0% 0%)" };

    const to: gsap.TweenVars =
      variant === "mask"
        ? { clipPath: "inset(0% 0% 0% 0%)", y: 0 }
        : variant === "blur"
          ? { opacity: 1, filter: "blur(0px)", y: 0 }
          : variant === "scale"
            ? { opacity: 1, scale: 1 }
            : variant === "wipe"
              ? { clipPath: "inset(0% 0% 0% 0%)" }
              : { y: 0, opacity: 1 };

    gsap.set(el, from);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        gsap.to(el, {
          ...to,
          duration,
          delay,
          ease: "power3.out",
          clearProps: "filter,clipPath,willChange",
        });
      },
      { threshold: amount, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(host);
    return () => io.disconnect();
  }, [variant, delay, duration, amount]);

  return (
    <Tag ref={outer as React.Ref<HTMLDivElement>} className={className}>
      <div ref={inner} data-reveal>
        {children}
      </div>
    </Tag>
  );
}
