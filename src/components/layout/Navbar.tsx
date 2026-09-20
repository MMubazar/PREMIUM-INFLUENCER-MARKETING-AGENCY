"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "@/components/visual/Logo";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { nav, site, socials } from "@/data/site";
import { useScrollLock } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [stuck, setStuck] = useState(false);
  const pathname = usePathname();

  // The menu remembers which route it was opened on, so navigating closes it
  // during render rather than through a state-setting effect.
  const [menu, setMenu] = useState({ open: false, at: pathname });
  const open = menu.open && menu.at === pathname;
  const setOpen = (v: boolean) => setMenu({ open: v, at: pathname });
  const lastY = useRef(0);
  const [hidden, setHidden] = useState(false);

  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 24);
      setHidden(y > 380 && y > lastY.current);
      lastY.current = y;
    };
    // Deferred so the first read happens after paint rather than synchronously
    // inside the effect body.
    const id = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-[transform,background-color,border-color,backdrop-filter] duration-500 ease-[var(--ease)]",
          stuck && !open ? "border-b border-[var(--rule)] bg-black/55 backdrop-blur-xl" : "border-b border-transparent",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div className="u-shell flex h-[4.5rem] items-center justify-between gap-6 md:h-[5.25rem]">
          <Link href="/" aria-label={`${site.name} — home`} className="relative z-10 shrink-0">
            <Logo className="text-[1.45rem] md:text-[1.7rem]" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="group relative py-2 text-[0.78rem] font-semibold uppercase tracking-[0.13em] text-[color:var(--bone-dim)] transition-colors duration-300 hover:text-[color:var(--bone)]"
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-[var(--signal)] transition-transform duration-500 ease-[var(--ease)]",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block">
            <MagneticButton>
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[var(--rule-strong)] px-5 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-500 hover:text-[color:var(--signal-ink)]"
              >
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--signal)] transition-transform duration-500 ease-[var(--ease)] group-hover:scale-y-100" />
                <span className="relative z-10">Let&rsquo;s talk</span>
                <svg viewBox="0 0 16 8" className="relative z-10 h-2 w-4" aria-hidden>
                  <g className="transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-1">
                    <path d="M0 4h14" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M10.5 0.5 14 4l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </g>
                </svg>
              </Link>
            </MagneticButton>
            </span>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 grid size-11 place-items-center rounded-full border border-[var(--rule-strong)] lg:hidden"
            >
              <span className="relative block h-[9px] w-[18px]">
                <span
                  className={cn(
                    "absolute left-0 block h-px w-full bg-current transition-all duration-400 ease-[var(--ease)]",
                    open ? "top-1 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-px bg-current transition-all duration-400 ease-[var(--ease)]",
                    open ? "top-1 w-full -rotate-45" : "top-[8px] w-3/5",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-[var(--ink)] pb-10 pt-[5.5rem] lg:hidden"
          >
            <nav aria-label="Mobile" className="u-shell flex-1 overflow-y-auto pt-6">
              <ul>
                {[...nav, { label: "Contact", href: "/contact" }].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ y: 42, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.16 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-[var(--rule)]"
                  >
                    <Link href={item.href} className="flex items-baseline justify-between py-5">
                      <span className="u-display text-[clamp(2rem,10vw,3.4rem)]">{item.label}</span>
                      <span className="u-meta text-[0.6rem]">{String(i + 1).padStart(2, "0")}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="u-shell mt-8 flex flex-wrap items-end justify-between gap-6"
            >
              <div>
                <p className="u-meta mb-2">Studios</p>
                <p className="text-sm text-[color:var(--bone-dim)]">{site.studios.join(" · ")}</p>
              </div>
              <ul className="flex gap-4">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer noopener" className="text-sm font-semibold tracking-[0.1em] text-[color:var(--bone-dim)]">
                      {s.short}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
