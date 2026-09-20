import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plate } from "@/components/visual/Plate";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { insights, getInsight } from "@/data/insights";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) return { title: "Article not found" };
  return {
    title: a.title,
    description: a.standfirst,
    openGraph: { title: a.title, description: a.standfirst, type: "article", publishedTime: a.date },
  };
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) notFound();

  const more = insights.filter((i) => i.slug !== a.slug).slice(0, 2);

  return (
    <article>
      <header className="u-shell border-b border-[var(--rule)] pb-[clamp(2.5rem,5vw,4rem)] pt-[clamp(7.5rem,12vw,10rem)]">
        <p className="u-meta">
          <span className="text-[color:var(--signal)]">{a.category}</span>
          <span className="ml-3">{a.readingTime} min read</span>
        </p>

        <TextReveal
          as="h1"
          className="mt-6 max-w-[20ch] text-[clamp(2rem,5.6vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          lines={[a.title]}
        />

        <Reveal variant="up" delay={0.15}>
          <p className="u-lead mt-7 max-w-[54ch]">{a.standfirst}</p>
          <p className="mt-8 text-[0.8rem] text-[color:var(--grey)]">
            {a.author} · {formatDate(a.date)}
          </p>
        </Reveal>
      </header>

      <div className="u-shell">
        <Reveal variant="mask">
          <div className="aspect-16/9 overflow-hidden bg-[var(--panel)]">
            <Plate seed={a.slug} hues={a.hues} variant="aperture" alt="" className="size-full object-cover" />
          </div>
        </Reveal>
      </div>

      <div className="u-shell u-bay">
        <div className="mx-auto max-w-[44rem]">
          {a.body.map((block, i) => (
            <section key={i} className={i ? "mt-10" : ""}>
              {block.heading && (
                <h2 className="u-display mt-4 text-[clamp(1.3rem,2.4vw,1.9rem)] leading-[1.02]">
                  {block.heading}
                </h2>
              )}
              <p className="u-body mt-4 max-w-none text-[clamp(1rem,0.5vw+0.92rem,1.18rem)]">
                {block.text}
              </p>
            </section>
          ))}

          {a.pull && (
            <blockquote className="my-14 border-l-2 border-[var(--signal)] pl-6">
              <p className="u-serif text-[clamp(1.4rem,3vw,2.2rem)] leading-[1.2] text-[color:var(--bone)]">
                {a.pull}
              </p>
            </blockquote>
          )}

          <div className="mt-14 border-t border-[var(--rule)] pt-8">
            <Button href="/contact" variant="outline">Talk to us about this</Button>
          </div>
        </div>
      </div>

      <section aria-labelledby="more" className="u-shell u-bay border-t border-[var(--rule)]">
        <h2 id="more" className="u-meta">Keep reading</h2>
        <ul className="mt-8 grid gap-10 md:grid-cols-2">
          {more.map((m) => (
            <li key={m.id}>
              <Link href={`/insights/${m.slug}`} className="group block" data-cursor="view">
                <div className="aspect-3/2 overflow-hidden bg-[var(--panel)]">
                  <Plate seed={m.slug} hues={m.hues} variant="field" alt="" className="size-full object-cover transition-transform duration-[1000ms] group-hover:scale-105" />
                </div>
                <h3 className="mt-5 text-[1.2rem] font-semibold leading-tight tracking-[-0.02em] transition-colors duration-500 group-hover:text-[color:var(--signal)]">
                  {m.title}
                </h3>
                <p className="u-body mt-2 text-[0.88rem]">{m.standfirst}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
