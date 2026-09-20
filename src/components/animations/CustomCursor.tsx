"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ensureGsap } from "@/lib/motion";
import { useFinePointer, useReducedMotion } from "@/lib/hooks";

/**
 * Desktop-only cursor. Any element can set its state with `data-cursor`:
 *   data-cursor="view" | "drag" | "explore" | "link" | "play" | "close"
 * Touch and reduced-motion users never see it and keep the native cursor.
 */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  // Derived from media queries rather than set inside the effect: touch and
  // reduced-motion visitors keep their native cursor and never mount this.
  const fine = useFinePointer();
  const noMotion = useReducedMotion();
  const on = fine && !noMotion;

  useEffect(() => {
    ensureGsap();
    if (!on) return;
    document.documentElement.setAttribute("data-cursor", "on");

    const d = dot.current!;
    const rg = ring.current!;
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(rg, "x", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(rg, "y", { duration: 0.5, ease: "power3.out" });

    let visible = false;
    const move = (e: PointerEvent) => {
      if (!visible) { visible = true; gsap.to([d, rg], { opacity: 1, duration: 0.3 }); }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);

      const target = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      const state = target?.dataset.cursor;
      if (state && state !== "on") {
        setActive(true);
        setLabel(["view", "drag", "explore", "play", "close"].includes(state) ? state : "");
      } else {
        const interactive = (e.target as HTMLElement)?.closest?.(
          "a,button,input,textarea,select,[role='button']",
        );
        setActive(Boolean(interactive));
        setLabel("");
      }
    };

    const leave = () => { visible = false; gsap.to([d, rg], { opacity: 0, duration: 0.2 }); };
    const down = () => gsap.to(rg, { scale: 0.82, duration: 0.2 });
    const up = () => gsap.to(rg, { scale: 1, duration: 0.3 });

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeAttribute("data-cursor");
    };
  }, [on]);

  if (!on) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block">
      <div
        ref={ring}
        className="absolute left-0 top-0 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full opacity-0 transition-[width,height,background-color,border-color] duration-300 ease-[var(--ease)]"
        style={{
          width: label ? 84 : active ? 56 : 34,
          height: label ? 84 : active ? 56 : 34,
          border: "1px solid color-mix(in srgb, var(--bone) 55%, transparent)",
          backgroundColor: label ? "var(--signal)" : "transparent",
          borderColor: label ? "var(--signal)" : undefined,
        }}
      >
        <span
          className="u-meta text-[0.6rem] leading-none text-[color:var(--signal-ink)] transition-opacity duration-200"
          style={{ opacity: label ? 1 : 0, letterSpacing: "0.14em" }}
        >
          {label}
        </span>
      </div>
      <div
        ref={dot}
        className="absolute left-0 top-0 size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--signal)] opacity-0 transition-opacity duration-200"
        style={{ opacity: label ? 0 : undefined }}
      />
    </div>
  );
}
