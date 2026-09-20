import Link from "next/link";
import { Plate } from "@/components/visual/Plate";
import { Reveal } from "@/components/animations/Reveal";
import { TextLink } from "@/components/ui/Button";
import { insights } from "@/data/insights";
import { formatDate } from "@/lib/utils";

export function InsightsTeaser() {
  const list = insights.slice(0, 3);

  return (
    <section aria-labelledby="insights-heading" className="u-bay">
      <div className="u-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="insights-heading" className="u-display u-d3 max-w-[16ch]">
            What we have learned lately
          </h2>
          <TextLink href="/insights">All writing</TextLink>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {list.map((a, i) => (
            <li key={a.id}>
              <Reveal variant="up" delay={i * 0.08}>
                <article className="group h-full">
                  <Link href={`/insights/${a.slug}`} data-cursor="view" className="flex h-full flex-col">
                    <div className="relative aspect-3/2 overflow-hidden bg-[var(--panel)]">
                      <Plate
                        seed={a.slug}
                        hues={a.hues}
                        variant={(["strata", "field", "aperture"] as const)[i % 3]}
                        alt=""
                        className="size-full object-cover transition-transform duration-[1000ms] ease-[var(--ease)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <p className="u-meta mt-5 flex items-center gap-3 text-[0.6rem]">
                      <span className="text-[color:var(--signal)]">{a.category}</span>
                      <span>{a.readingTime} min</span>
                    </p>
                    <h3 className="mt-3 text-[clamp(1.12rem,1.7vw,1.45rem)] font-semibold leading-[1.16] tracking-[-0.02em] transition-colors duration-500 group-hover:text-[color:var(--signal)]">
                      {a.title}
                    </h3>
                    <p className="u-body mt-3 text-[0.88rem]">{a.standfirst}</p>
                    <p className="mt-4 text-[0.72rem] text-[color:var(--grey)]">
                      {a.author} · {formatDate(a.date)}
                    </p>
                  </Link>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
