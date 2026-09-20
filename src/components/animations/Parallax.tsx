"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, ensureGsap, reduced } from "@/lib/motion";

export function Parallax({
  children,
  amount = 90,
  className = "",
}: {
  children: React.ReactNode;
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsap();
    const el = ref.current;
    if (!el || reduced() || window.innerWidth < 768) return;

    const tween = gsap.fromTo(
      el,
      { y: amount * 0.5 },
      {
        y: -amount * 0.5,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
      },
    );
    return () => { tween.scrollTrigger?.kill(); tween.kill(); ScrollTrigger.refresh(); };
  }, [amount]);

  return <div ref={ref} className={className}>{children}</div>;
}
