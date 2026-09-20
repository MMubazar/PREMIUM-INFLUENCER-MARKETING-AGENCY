import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Portrait } from "@/components/visual/Portrait";
import { PlatformIcon, platformLabel } from "@/components/visual/PlatformIcon";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CampaignCard } from "@/components/campaigns/CampaignCard";
import { creators, getCreator } from "@/data/creators";
import { campaigns } from "@/data/campaigns";
import { compact } from "@/lib/utils";

export function generateStaticParams() {
  return creators.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/creators/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCreator(slug);
  if (!c) return { title: "Creator not found" };
  return {
    title: `${c.name} (${c.handle})`,
    description: `${c.category} creator in ${c.city}. ${c.bio}`,
  };
}

export default async function CreatorPage({ params }: PageProps<"/creators/[slug]">) {
  const { slug } = await params;
  const c = getCreator(slug);
  if (!c) notFound();

  const work = campaigns.filter((k) => k.creatorSlugs.includes(c.slug));
  const related = creators.filter((k) => k.category === c.category && k.slug !== c.slug).slice(0, 4);

  return (
    <article>
      <header className="u-shell pb-[clamp(2.5rem,5vw,4rem)] pt-[clamp(7.5rem,12vw,10rem)]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16">
          <div>
            <Link href="/creators" className="u-meta transition-colors hover:text-[color:var(--bone)]">
              ← Back to the roster
            </Link>
            <Badge tone="signal" className="ml-4">{c.category}</Badge>

            <TextReveal as="h1" className="u-display u-d1 mt-7" lines={[c.name]} />
            <p className="mt-4 text-[1rem] text-[color:var(--grey)]">{c.handle} · {c.city}</p>

            <Reveal variant="up" delay={0.15}>
              <p className="u-lead mt-8">{c.bio}</p>
            </Reveal>

            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-[var(--rule)] pt-9 sm:grid-cols-4">
              {[
                { t: "Followers", v: compact(c.followers) },
                { t: "Engagement", v: `${c.engagement}%`, accent: true },
                { t: "Audience", v: c.audience.split, small: true },
                { t: "Top markets", v: c.audience.top, small: true },
              ].map((m) => (
                <div key={m.t}>
                  <dt className="u-meta text-[0.6rem]">{m.t}</dt>
                  <dd className={m.small ? "mt-2.5 text-[0.85rem] leading-snug text-[color:var(--bone-dim)]" : `u-num mt-2.5 text-[1.8rem] ${m.accent ? "text-[color:var(--signal)]" : ""}`}>
                    {m.v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-8">
              <div>
                <p className="u-meta mb-3">Platforms</p>
                <ul className="flex gap-4">
                  {c.platforms.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-[0.85rem] text-[color:var(--bone-dim)]">
                      <PlatformIcon platform={p} className="size-4" />
                      {platformLabel[p]}
                    </li>
                  ))}
                </ul>
              </div>
              <Button href="/contact">Book this creator</Button>
            </div>
          </div>

          <Reveal variant="mask">
            <div className="aspect-4/5 overflow-hidden bg-[var(--panel)]">
              <Portrait
                seed={c.slug}
                hues={c.hues}
                src={c.image}
                alt={`Generated portrait representing ${c.name}`}
                className="size-full object-cover"
              />
            </div>
            <p className="mt-3 text-[0.7rem] text-[color:var(--grey)]">
              Generated portrait — this creator is fictional.
            </p>
          </Reveal>
        </div>
      </header>

      {work.length > 0 && (
        <section aria-labelledby="creator-work" className="u-shell u-bay border-t border-[var(--rule)]">
          <h2 id="creator-work" className="u-display u-d3">Campaigns</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {work.map((k) => (
              <li key={k.id}><CampaignCard campaign={k} /></li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="u-shell u-bay border-t border-[var(--rule)]">
          <h2 id="related" className="u-display u-d3">More in {c.category}</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6">
            {related.map((r) => (
              <li key={r.id}>
                <Link href={`/creators/${r.slug}`} className="group block" data-cursor="view">
                  <div className="aspect-4/5 overflow-hidden bg-[var(--panel)]">
                    <Portrait
                      seed={r.slug}
                      hues={r.hues}
                      src={r.image}
                      alt={`Generated portrait representing ${r.name}`}
                      className="size-full object-cover transition-transform duration-[900ms] ease-[var(--ease)] group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-[0.92rem] font-semibold">{r.name}</p>
                  <p className="text-[0.78rem] text-[color:var(--grey)]">{r.handle} · {compact(r.followers)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
