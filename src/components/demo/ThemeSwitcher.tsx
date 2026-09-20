"use client";

import { useState, useSyncExternalStore } from "react";
import { themes, defaultTheme } from "@/data/themes";

/* The <html data-theme> attribute IS the store — the inline script in
   layout.tsx may already have set it before React hydrates, so it is read
   rather than mirrored into state. */
const subscribe = (onChange: () => void) => {
  window.addEventListener("hs:theme", onChange);
  return () => window.removeEventListener("hs:theme", onChange);
};
const readTheme = () => document.documentElement.getAttribute("data-theme") ?? defaultTheme;
const serverTheme = () => defaultTheme;

/**
 * Demo-only control. Proves the claim that the whole site — chrome, type,
 * surfaces and every piece of generated artwork — re-skins from a handful of
 * custom properties, with no rebuild and no component changes.
 *
 * Delete this component and `src/data/themes.ts` for a real client build; the
 * skin they choose just becomes the values in :root.
 */
export function ThemeSwitcher() {
  const active = useSyncExternalStore(subscribe, readTheme, serverTheme);
  const [open, setOpen] = useState(false);

  const pick = (id: string) => {
    document.documentElement.setAttribute("data-theme", id);
    try { localStorage.setItem("hs-theme", id); } catch {}
    window.dispatchEvent(new Event("hs:theme"));
  };

  const current = themes.find((t) => t.id === active) ?? themes[0];

  return (
    <div className="fixed bottom-4 left-4 z-[70] print:hidden">
      <div className="flex items-center gap-2 rounded-full border border-[var(--rule-strong)] bg-black/70 p-1.5 backdrop-blur-xl">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex items-center gap-2 rounded-full px-2.5 py-1.5"
          title="Demo control — swap the brand skin"
        >
          <span
            aria-hidden
            className="size-3 rounded-full ring-1 ring-inset ring-white/25"
            style={{ background: current.swatch[0] }}
          />
          <span className="u-meta text-[0.58rem] leading-none text-[color:var(--bone-dim)]">
            Brand skin
          </span>
        </button>

        <div
          role="group"
          aria-label="Brand skin"
          className="flex items-center gap-1 overflow-hidden transition-[max-width,opacity] duration-500 ease-[var(--ease)]"
          style={{ maxWidth: open ? "16rem" : "0rem", opacity: open ? 1 : 0 }}
        >
          {themes.map((t) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => pick(t.id)}
                aria-pressed={on}
                tabIndex={open ? 0 : -1}
                title={`${t.name} — ${t.note}`}
                className={`relative grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                  on ? "bg-white/12" : "hover:bg-white/8"
                }`}
              >
                <span className="sr-only">{`${t.name}. ${t.note}`}</span>
                <span
                  aria-hidden
                  className="size-3 rounded-full ring-1 ring-inset ring-white/25"
                  style={{ background: t.swatch[0] }}
                />
                {on && (
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full border"
                    style={{ borderColor: t.swatch[0] }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
