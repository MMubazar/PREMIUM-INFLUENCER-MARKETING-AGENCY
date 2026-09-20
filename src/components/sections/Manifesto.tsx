import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Parallax } from "@/components/animations/Parallax";
import { Plate } from "@/components/visual/Plate";
import { TextLink } from "@/components/ui/Button";

const pillars = [
  { title: "Creator strategy", text: "The roster is built from the campaign outward, not from a follower threshold inward." },
  { title: "Audience understanding", text: "We read comment sections before media kits. One tells you what an audience believes; the other tells you what it costs." },
  { title: "Campaign storytelling", text: "A format people can return to beats a post people scroll past, every quarter we have measured it." },
  { title: "Social-first content", text: "Made for the platform it lives on, by the person whose channel it lives on." },
  { title: "Performance measurement", text: "One commercial number, agreed in week one, reported honestly in week twelve." },
];

export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-heading" className="u-bay border-b border-[var(--rule)]">
      <div className="u-shell">
        <div className="u-grid items-start gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <TextReveal
              as="h2"
              id="manifesto-heading"
              className="u-display u-d2"
              lines={[
                "We don\u2019t just",
                "find creators.",
                <span key="build" className="u-serif normal-case text-[color:var(--signal)]">We build</span>,
                <span key="moments" className="u-serif normal-case text-[color:var(--signal)]">cultural moments.</span>,
              ]}
            />

            <Reveal variant="up" delay={0.15}>
              <p className="u-lead mt-9">
                Anyone can rent an audience for a day. The work that pays for itself is the work
                people repeat — in a group chat, in a comment, in a shop, a week later.
              </p>
            </Reveal>

            <Reveal variant="up" delay={0.22}>
              <div className="mt-10">
                <TextLink href="/about">How we work</TextLink>
              </div>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pl-8">
            <Parallax amount={60}>
              <Reveal variant="mask">
                <div className="relative aspect-4/5 overflow-hidden">
                  <Plate
                    seed="manifesto"
                    hues={[338, 200]}
                    variant="aperture"
                    alt="Generated artwork standing in for a behind-the-scenes campaign still"
                    className="size-full object-cover"
                  />
                </div>
              </Reveal>
            </Parallax>
            <p className="mt-3 text-[0.7rem] text-[color:var(--grey)]">
              On set, Second Skin intake week — sample imagery
            </p>
          </div>
        </div>

        <ol className="mt-16 grid grid-cols-1 gap-px border-t border-[var(--rule)] sm:grid-cols-2 lg:grid-cols-5 lg:mt-20">
          {pillars.map((p, i) => (
            <li key={p.title} className="border-b border-[var(--rule)] lg:border-b-0">
              <Reveal variant="up" delay={i * 0.06}>
                <div className="py-7 lg:pr-6">
                  <h3 className="text-[0.95rem] font-semibold tracking-[-0.01em]">{p.title}</h3>
                  <p className="u-body mt-2.5 text-[0.88rem]">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
