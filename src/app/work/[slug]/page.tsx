import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plate } from "@/components/visual/Plate";
import { Portrait } from "@/components/visual/Portrait";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { campaigns, getCampaign, nextCampaign } from "@/data/campaigns";
import { getCreator } from "@/data/creators";
import { compact } from "@/lib/utils";

export function generateStaticParams() {
  return campaigns.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCampaign(slug);
  if (!c) return { title: "Campaign not found" };
  return {
    title: `${c.title} — ${c.client}`,
    description: c.summary,
    openGraph: { title: `${c.title} — ${c.client}`, description: c.summary, type: "article" },
  };
}

const chapters: { key: keyof ReturnType<typeof pick>; label: string }[] = [
  { key: "challenge", label: "The challenge" },
  { key: "strategy", label: "The strategy" },
  { key: "selection", label: "Creator selection" },
  { key: "content", label: "The content" },
  { key: "distribution", label: "Distribution" },
];

function pick(c: NonNullable<ReturnType<typeof getCampaign>>) {
  return {
    challenge: c.challenge,
    strategy: c.strategy,
    selection: c.selection,
    content: c.content,
    distribution: c.distribution,
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = getCampaign(slug);
  if (!c) notFound();

  const body = pick(c);
  const next = nextCampaign(slug);
  const cast = c.creatorSlugs.map(getCreator).filter(Boolean);

  return (
    <article>
      {/* Hero */}
      <header className="relative">
        <div className="relative h-[62svh] min-h-[26rem] overflow-hidden md:h-[78svh]">
          <Plate
            seed={`${c.slug}-hero`}
            hues={c.hues}
            src={c.image}
            video={c.video}
            variant="aperture"
            alt={`Generated key art for the ${c.title} campaign`}
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/55" />
        </div>

        <div className="u-shell relative -mt-[22vh] pb-[clamp(2.5rem,5vw,4rem)] md:-mt-[26vh]">
          <p className="u-meta">{c.client}</p>
          <TextReveal as="h1" className="u-display u-d1 mt-5" lines={[c.title]} />
          <Reveal variant="up" delay={0.2}>
            <p className="u-lead mt-7 max-w-[50ch]">{c.summary}</p>
          </Reveal>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--rule)] pt-8 sm:grid-cols-4">
            {[
              { t: "Category", v: c.category },
              { t: "Type", v: c.type },
              { t: "Year", v: String(c.year) },
              { t: "Region", v: c.region },
            ].map((m) => (
              <div key={m.t}>
                <dt className="u-meta text-[0.6rem]">{m.t}</dt>
                <dd className="mt-2 text-[0.95rem] font-semibold">{m.v}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-8 flex flex-wrap gap-2">
            {c.services.map((s) => (
              <li key={s}><Badge tone="line">{s}</Badge></li>
            ))}
          </ul>
        </div>
      </header>

      {/* Chapters */}
      <div className="u-shell border-t border-[var(--rule)]">
        {chapters.map((ch, i) => (
          <section key={ch.key} className="grid gap-6 border-b border-[var(--rule)] py-[clamp(2.75rem,6vw,5rem)] md:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] md:gap-16">
            <div className="md:sticky md:top-[18vh] md:self-start">
              <span className="u-num text-[0.78rem] text-[color:var(--signal)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="u-display mt-3 text-[clamp(1.5rem,3vw,2.4rem)] leading-[0.95]">{ch.label}</h2>
            </div>
            <div>
              <p className="u-body max-w-[60ch] text-[clamp(1rem,0.5vw+0.9rem,1.2rem)]">{body[ch.key]}</p>

              {ch.key === "selection" && cast.length > 0 && (
                <ul className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {cast.map((cr) => (
                    <li key={cr!.id}>
                      <Link href={`/creators/${cr!.slug}`} className="group block" data-cursor="view">
                        <div className="aspect-4/5 overflow-hidden bg-[var(--panel)]">
                          <Portrait
                            seed={cr!.slug}
                            hues={cr!.hues}
                            src={cr!.image}
                            alt={`Generated portrait representing ${cr!.name}`}
                            className="size-full object-cover transition-transform duration-[900ms] ease-[var(--ease)] group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-3 truncate text-[0.88rem] font-semibold">{cr!.name}</p>
                        <p className="truncate text-[0.76rem] text-[color:var(--grey)]">
                          {cr!.handle} · {compact(cr!.followers)}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Results */}
      <section aria-labelledby="results" className="on-paper u-grain u-bay">
        <div className="u-shell relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="results" className="u-display u-d3 max-w-[14ch]">What happened</h2>
            <p className="max-w-[34ch] text-[0.8rem] leading-relaxed text-black/55">
              Sample figures for this demo build. {c.outcome}
            </p>
          </div>

          <dl className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
            {c.results.map((m) => (
              <div key={m.label} className="border-b border-black/15 py-7 lg:border-b-0 lg:border-t lg:pr-4">
                <Reveal variant="up">
                  <dd className="u-num text-[clamp(2.4rem,4vw,3.6rem)]">{m.value}</dd>
                  <dt className="mt-3 text-[0.9rem] font-semibold">{m.label}</dt>
                  {m.note && <p className="mt-1.5 text-[0.76rem] text-black/50">{m.note}</p>}
                </Reveal>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gallery" className="u-bay border-b border-[var(--rule)]">
        <div className="u-shell">
          <h2 id="gallery" className="u-meta mb-8">From the campaign</h2>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {c.gallery.map((g, i) => (
              <li key={g.caption} className={i % 4 === 1 ? "md:row-span-2" : ""}>
                <Reveal variant="mask" delay={i * 0.06}>
                  <figure>
                    <div className={`overflow-hidden bg-[var(--panel)] ${g.ratio === "portrait" ? "aspect-4/5" : g.ratio === "square" ? "aspect-square" : "aspect-3/2"}`}>
                      <Plate
                        seed={`${c.slug}-g${i}`}
                        hues={g.hues}
                        variant={i % 3 === 0 ? "strata" : i % 3 === 1 ? "field" : "aperture"}
                        alt={`Generated still: ${g.caption}`}
                        className="size-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[0.72rem] text-[color:var(--grey)]">{g.caption}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Next */}
      <section className="u-shell u-bay">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="u-meta">Next campaign</p>
            <Link href={`/work/${next.slug}`} className="group mt-4 block" data-cursor="view">
              <span className="u-display u-d2 transition-colors duration-500 group-hover:text-[color:var(--signal)]">
                {next.title}
              </span>
              <span className="mt-3 block text-[0.78rem] uppercase tracking-[0.11em] text-[color:var(--grey)]">
                {next.client} · {next.category}
              </span>
            </Link>
          </div>
          <Button href="/work" variant="outline">All campaigns</Button>
        </div>
      </section>
    </article>
  );
}
