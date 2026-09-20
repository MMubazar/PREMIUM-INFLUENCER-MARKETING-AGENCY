"use client";

import { useEffect, useRef } from "react";
import { gsap, ensureGsap, reduced } from "@/lib/motion";

/**
 * Line-masked headline reveal. Lines are authored, not measured, so the break
 * points are a typographic decision rather than whatever the viewport decides.
 */
export function TextReveal({
  lines,
  className = "",
  lineClassName = "",
  as = "h2",
  delay = 0,
  stagger = 0.075,
  play = true,
  id,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  as?: React.ElementType;
  delay?: number;
  stagger?: number;
  play?: boolean;
  id?: string;
}) {
  const Tag = as as unknown as "h2";
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    ensureGsap();
    const el = ref.current;
    if (!el || !play) return;
    const inner = el.querySelectorAll<HTMLElement>("[data-line-inner]");
    if (!inner.length) return;

    if (reduced()) {
      gsap.set(inner, { yPercent: 0, opacity: 1 });
      return;
    }

    gsap.set(inner, { yPercent: 108, opacity: 0.001 });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        gsap.to(inner, {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          delay,
          stagger,
          ease: "power4.out",
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay, stagger, play]);

  return (
    <Tag ref={ref as React.Ref<HTMLHeadingElement>} id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`u-line-mask ${lineClassName}`}>
          <span data-line-inner>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
