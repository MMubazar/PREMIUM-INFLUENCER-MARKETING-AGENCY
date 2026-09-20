import { Portrait } from "@/components/visual/Portrait";
import { Reveal } from "@/components/animations/Reveal";
import { team } from "@/data/team";

export function Team() {
  return (
    <section aria-labelledby="team-heading" className="u-bay border-t border-[var(--rule)]">
      <div className="u-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="team-heading" className="u-display u-d3 max-w-[14ch]">Who you actually work with</h2>
          <p className="u-body max-w-[32ch] text-[0.92rem]">
            No account layer. The people below run the campaigns and answer the emails.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-16 md:grid-cols-3 md:gap-x-6 lg:grid-cols-6">
          {team.map((m, i) => (
            <li key={m.id}>
              <Reveal variant="up" delay={i * 0.05}>
                <figure className="group">
                  <div className="relative aspect-4/5 overflow-hidden bg-[var(--panel)]">
                    <Portrait
                      seed={m.id + m.name}
                      hues={m.hues}
                      alt={`Generated portrait representing ${m.name}`}
                      className="size-full object-cover transition-transform duration-[900ms] ease-[var(--ease)] group-hover:scale-[1.04]"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/90 to-transparent p-3 pt-10 opacity-0 transition-all duration-500 ease-[var(--ease)] group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-[0.75rem] text-[color:var(--bone-dim)]">{m.note}</span>
                    </figcaption>
                  </div>
                  <p className="mt-3.5 text-[0.95rem] font-semibold leading-snug">{m.name}</p>
                  <p className="mt-1 text-[0.78rem] leading-snug text-[color:var(--grey)]">{m.role}</p>
                  <p className="mt-1 text-[0.72rem] text-[color:var(--grey)]">{m.city}</p>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[0.72rem] text-[color:var(--grey)]">
          Sample team for this demo build.
        </p>
      </div>
    </section>
  );
}
