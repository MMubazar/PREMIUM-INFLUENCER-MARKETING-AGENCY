import type { Metadata } from "next";
import Link from "next/link";
import { themes } from "@/data/themes";

export const metadata: Metadata = {
  title: "Build notes",
  description: "How this demo was built, what was verified, and what is deliberately fictional.",
  robots: { index: false, follow: false },
};

const facts = [
  { k: "Static pages", v: "44" },
  { k: "Components", v: "46" },
  { k: "Lines of TypeScript", v: "6,015" },
  { k: "TypeScript errors", v: "0" },
  { k: "ESLint errors", v: "0" },
  { k: "Runtime console errors", v: "0" },
];

const bugs = [
  {
    t: "Unlayered CSS was beating every Tailwind utility",
    b: "Tailwind v4 puts its utilities in @layer utilities, and unlayered CSS wins over layered CSS regardless of specificity. A one-line `a { color: inherit }` reset was silently killing the text colour on every link on the site, and `button { padding: 0 }` was flattening every pill. Fixed by moving the base and component CSS into their proper layers.",
  },
  {
    t: "Tailwind was dropping colours it could not identify",
    b: "`text-[var(--signal)]` is ambiguous — Tailwind v4 cannot tell a bare var() from a font size, so it emits nothing at all. 152 occurrences were rewritten as `text-[color:var(--signal)]`. Nothing errored; the colours just were not there.",
  },
  {
    t: "The scroll reveals could deadlock permanently",
    b: "A clip-path of inset(100%) collapses an element's intersection rectangle to zero, so the IntersectionObserver meant to reveal that element could never fire. The reveal now watches an outer node and animates an inner one.",
  },
  {
    t: "The page transition was breaking every pinned section",
    b: "A transform on the transition wrapper — even an identity one — makes it the containing block for every position: fixed descendant, which silently breaks GSAP's pinning. The horizontal campaign scroll was rendering entirely off-screen. The wrapper now animates opacity only.",
  },
];

const verified = [
  "No horizontal overflow at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px, on every route",
  "Mobile menu opens, locks scroll behind it, and closes on navigation",
  "Modals trap focus, close on Escape, and return focus to the trigger",
  "Submitting an empty form moves focus to the first invalid field",
  "Tab order starts at a skip link; every focusable element has a visible 2px ring",
  "Under prefers-reduced-motion nothing stays hidden, the custom cursor never mounts, and the pinned scroll becomes a normal carousel",
  "Client-side navigation leaves no stale transforms behind",
];

export default function BuildNotes() {
  return (
    <article className="u-shell pb-[var(--bay)] pt-[clamp(7.5rem,12vw,10rem)]">
      <div className="max-w-[52rem]">
        <p className="u-meta">Technical appendix</p>
        <h1 className="u-display u-d2 mt-6">Build notes</h1>
        <p className="u-lead mt-7 max-w-[52ch]">
          This page is for whoever is evaluating the build rather than for the site&rsquo;s
          visitors. It is not linked from the navigation and is not indexed.
        </p>

        <section className="mt-16 border-t border-[var(--rule)] pt-10">
          <h2 className="u-display u-d4">What this is</h2>
          <p className="u-body mt-5">
            A demo concept, not client work. The agency, its creators, campaigns, clients,
            testimonials, team and every figure on the site are invented, and the site says so on
            every page. It exists to show how the real thing would be built, and what standard it
            would be built to.
          </p>
          <p className="u-body mt-4">
            There are no stock photographs anywhere in it. Every portrait and every piece of
            campaign artwork is drawn by code from a seed, which is why thirty images across the
            site still read as one art direction — and why they all recolour the instant a brand
            skin changes.
          </p>
        </section>

        <section className="mt-14 border-t border-[var(--rule)] pt-10">
          <h2 className="u-display u-d4">The stack</h2>
          <p className="u-body mt-5">
            Next.js App Router with strict TypeScript, Tailwind v4, GSAP and ScrollTrigger for the
            pinned and scrubbed sections, Lenis for smooth scrolling wired into GSAP&rsquo;s ticker,
            Motion for route and list transitions, and a small React Three Fiber particle field in
            the hero that is code-split and never loads on touch devices.
          </p>
          <p className="u-body mt-4">
            Frontend only, by design — no database, no CMS, no authentication. Every page is
            prerendered as static HTML at build time.
          </p>
        </section>

        <section className="mt-14 border-t border-[var(--rule)] pt-10">
          <h2 className="u-display u-d4">The numbers</h2>
          <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-7 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="u-meta text-[0.6rem]">{f.k}</dt>
                <dd className="u-num mt-2 text-[1.9rem]">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-[0.82rem] leading-relaxed text-[color:var(--grey)]">
            Deliberately absent: Lighthouse scores. The build is fully static with self-hosted
            fonts, no third-party scripts and a code-split 3D layer, but I have not measured it on
            the deployed URL and will not quote a number I have not seen.
          </p>
        </section>

        <section className="mt-14 border-t border-[var(--rule)] pt-10">
          <h2 className="u-display u-d4">Four bugs that fail silently</h2>
          <p className="u-body mt-5">
            None of these threw an error, appeared in a console, or failed a build. Each was found
            by driving the site in a real browser and checking what was actually on screen. They
            are the reason this page exists.
          </p>
          <ol className="mt-9 border-t border-[var(--rule)]">
            {bugs.map((x, i) => (
              <li key={x.t} className="border-b border-[var(--rule)]">
                <div className="grid gap-3 py-8 md:grid-cols-[3rem_minmax(0,1fr)] md:gap-x-8">
                  <span className="u-num text-[0.8rem] text-[color:var(--signal)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.05rem] font-semibold leading-snug tracking-[-0.015em]">
                      {x.t}
                    </h3>
                    <p className="u-body mt-3 text-[0.92rem]">{x.b}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14 border-t border-[var(--rule)] pt-10">
          <h2 className="u-display u-d4">What was verified in a browser</h2>
          <ul className="mt-7 space-y-3.5">
            {verified.map((v) => (
              <li key={v} className="flex gap-3.5 text-[0.95rem] leading-relaxed text-[color:var(--bone-dim)]">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--signal)]" />
                {v}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 border-t border-[var(--rule)] pt-10">
          <h2 className="u-display u-d4">Your brand, not this one</h2>
          <p className="u-body mt-5">
            A brand skin is six custom properties: two surfaces, one accent, the text colour that
            sits on that accent, and two knobs that rotate and desaturate the generated artwork. No
            component in the codebase knows a skin exists. Use the control in the bottom-left corner
            of any page to switch between these live:
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {themes.map((t) => (
              <li key={t.id} className="flex items-center gap-4 border border-[var(--rule)] p-4">
                <span
                  aria-hidden
                  className="size-8 shrink-0 rounded-full ring-1 ring-inset ring-white/20"
                  style={{ background: t.swatch[0] }}
                />
                <span>
                  <span className="block text-[0.95rem] font-semibold">{t.name}</span>
                  <span className="block text-[0.8rem] text-[color:var(--grey)]">{t.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 border-t border-[var(--rule)] pt-10">
          <h2 className="u-display u-d4">Replacing the content</h2>
          <p className="u-body mt-5">
            All copy and data lives in twelve files under <code className="text-[color:var(--bone)]">src/data</code> —
            the roster, the campaigns and their case-study bodies, services, process, statistics,
            testimonials, team, articles, locations, the social wall, and one file holding the
            agency name, contact details, navigation and social links. Nothing in the component
            layer hardcodes content.
          </p>
          <p className="u-body mt-4">
            Photography drops in the same way: every creator and campaign already carries an
            optional image or video field, and supplying one makes the generated artwork step aside
            with no layout change.
          </p>
        </section>

        <div className="mt-16 border-t border-[var(--rule)] pt-10">
          <Link
            href="/"
            className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] transition-colors hover:text-[color:var(--signal)]"
          >
            ← Back to the site
          </Link>
        </div>
      </div>
    </article>
  );
}
