"use client";

import { useEffect, useRef } from "react";
import { gsap, ensureGsap, reduced } from "@/lib/motion";

export function Counter({
  value,
  suffix = "",
  decimals = 0,
  className = "",
  duration = 1.9,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    ensureGsap();
    const el = ref.current;
    if (!el) return;
    const write = (n: number) => { el.textContent = n.toFixed(decimals) + suffix; };

    if (reduced()) { write(value); return; }

    write(0);
    const obj = { n: 0 };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        gsap.to(obj, {
          n: value,
          duration,
          ease: "power2.out",
          onUpdate: () => write(obj.n),
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, suffix, decimals, duration]);

  return (
    <span ref={ref} className={className}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
