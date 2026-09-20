import { Counter } from "@/components/animations/Counter";
import { Reveal } from "@/components/animations/Reveal";
import { stats } from "@/data/results";

/**
 * The one paper-white section on the page. Switching surface here marks the
 * shift from portfolio to proof without adding any new decoration.
 */
export function Results() {
  return (
    <section aria-labelledby="results-heading" className="on-paper u-grain relative u-bay">
      <div className="u-shell relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="results-heading" className="u-display u-d3 max-w-[16ch]">
            Nine years, counted honestly
          </h2>
          <p className="max-w-[32ch] text-[0.8rem] leading-relaxed text-black/55">
            Sample figures for this demo site. Real numbers replace them one-for-one,
            and we publish the campaigns that missed alongside the ones that did not.
          </p>
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-x-8 border-t border-black/15 sm:grid-cols-2 lg:grid-cols-5 lg:border-t-0">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="border-b border-black/15 py-8 lg:border-b-0 lg:border-t lg:pr-4 lg:pt-9"
            >
              <Reveal variant="up" delay={i * 0.07}>
                <dd className="u-num text-[clamp(2.6rem,4.3vw,3.9rem)] text-[color:var(--ink)]">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </dd>
                <dt className="mt-4 text-[0.92rem] font-semibold leading-snug tracking-[-0.01em]">
                  {s.label}
                </dt>
                {s.note && <p className="mt-1.5 text-[0.78rem] text-black/50">{s.note}</p>}
              </Reveal>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
