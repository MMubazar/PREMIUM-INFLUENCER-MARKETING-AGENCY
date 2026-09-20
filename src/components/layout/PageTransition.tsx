"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, ensureGsap, reduced } from "@/lib/motion";

/**
 * Route-enter wipe: a panel clears upward as the new page fades in.
 *
 * The content is animated with OPACITY ONLY, deliberately. A transform on this
 * wrapper — even an identity one — would make it the containing block for every
 * `position: fixed` descendant, which silently breaks every ScrollTrigger pin
 * on the page. The panel carries the movement instead.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    ensureGsap();

    // First mount (and React's double-invoked effects in development) must not
    // play the transition — only a genuine route change does.
    if (lastPath.current === null || lastPath.current === pathname) {
      lastPath.current = pathname;
      return;
    }
    lastPath.current = pathname;
    if (reduced()) return;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(content.current, { clearProps: "all" });
        ScrollTrigger.refresh();
      },
    });

    tl.set(panel.current, { yPercent: 100, display: "block" })
      .to(panel.current, { yPercent: 0, duration: 0.45, ease: "power4.inOut" })
      .set(content.current, { opacity: 0 })
      .to(panel.current, { yPercent: -100, duration: 0.6, ease: "power4.inOut" }, "+=0.04")
      .to(content.current, { opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.4")
      .set(panel.current, { display: "none" });

    return () => { tl.kill(); };
  }, [pathname]);

  return (
    <>
      <div
        ref={panel}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[300] hidden bg-[var(--signal)]"
      />
      <div ref={content}>{children}</div>
    </>
  );
}
