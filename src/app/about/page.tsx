import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Team } from "@/components/sections/Team";
import { Results } from "@/components/sections/Results";
import { Plate } from "@/components/visual/Plate";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Parallax";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "An influencer marketing agency built out of a group chat of forty creators. How we work, what we believe, and who does the work.",
};

const beliefs = [
  {
    t: "The brief is the work",
    b: "Most creator campaigns fail before anyone is cast. We spend the first fortnight on the commercial problem and write a brief short enough that a creator can carry it in their own voice.",
  },
  {
    t: "Creators are not media",
    b: "They are a supply chain with one human node. We build rosters with slack in them, pay fallow months, and cap revisions in the contract — because resentment shows up in the content six weeks later.",
  },
  {
    t: "Report the number you agreed",
    b: "Reach is a diagnostic. We agree the commercial metric in week one and report against it in week twelve, including the quarters where it did not go our way.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={`Est. ${site.founded}`}
        lines={["We live where", "brands meet", "culture."]}
        lede="Hearsay started as a group chat of forty creators who were tired of being briefed like billboards. It is now an agency of twenty-six across three studios, working the same way."
        meta={[
          { label: "Founded", value: String(site.founded) },
          { label: "People", value: "26" },
          { label: "Studios", value: site.studios.join(", ") },
        ]}
      />

      {/* Story */}
      <section aria-labelledby="story" className="u-shell u-bay border-b border-[var(--rule)]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div>
            <h2 id="story" className="u-display u-d3 max-w-[15ch]">
              Started by people who were being briefed badly
            </h2>
            <div className="mt-8 space-y-6">
              <p className="u-body">
                In 2017 our founder was a creator taking brand deals and rewriting every script she was
                sent. The brands were not stupid — they simply had no way to tell the difference between
                an audience that watched and an audience that believed.
              </p>
              <p className="u-body">
                So the first version of this agency was a spreadsheet: forty creators, their real
                completion rates, and honest notes on which brands they would never work with. Nine years
                later the spreadsheet is a roster of a hundred and fifty, and the notes are still honest.
              </p>
              <p className="u-serif text-[clamp(1.35rem,2.6vw,2rem)] leading-[1.24] text-[color:var(--bone)]">
                We are not in the business of renting attention. We are in the business of being worth
                repeating.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { s: "about-1", h: [342, 26] as [number, number], v: "aperture" as const, r: "aspect-4/5" },
              { s: "about-2", h: [266, 6] as [number, number], v: "strata" as const, r: "aspect-square" },
              { s: "about-3", h: [26, 210] as [number, number], v: "field" as const, r: "aspect-square" },
              { s: "about-4", h: [6, 342] as [number, number], v: "aperture" as const, r: "aspect-4/5" },
            ].map((p, i) => (
              <Reveal key={p.s} variant="mask" delay={i * 0.08} className={i % 2 ? "mt-8" : ""}>
                <Parallax amount={i % 2 ? 50 : 20}>
                  <div className={`overflow-hidden bg-[var(--panel)] ${p.r}`}>
                    <Plate seed={p.s} hues={p.h} variant={p.v} alt="" className="size-full object-cover" />
                  </div>
                </Parallax>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section aria-labelledby="beliefs" className="u-shell u-bay border-b border-[var(--rule)]">
        <h2 id="beliefs" className="u-meta">How we work</h2>
        <ol className="mt-10 border-t border-[var(--rule)]">
          {beliefs.map((b, i) => (
            <li key={b.t} className="border-b border-[var(--rule)]">
              <Reveal variant="up" delay={i * 0.07}>
                <div className="grid gap-4 py-9 md:grid-cols-[4rem_minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-x-10">
                  <span className="u-num text-[0.85rem] text-[color:var(--signal)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="u-display text-[clamp(1.4rem,2.6vw,2.1rem)] leading-[0.98]">{b.t}</h3>
                  <p className="u-body">{b.b}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <Results />
      <Team />

      <section className="u-shell u-bay">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="u-display u-d2 max-w-[14ch]">Come and argue with our brief</h2>
          <Button href="/contact">Start a campaign</Button>
        </div>
      </section>
    </>
  );
}
