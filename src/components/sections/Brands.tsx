import { Reveal } from "@/components/animations/Reveal";
import { brands } from "@/data/site";

/**
 * Brand marks as a typographic index rather than a grey logo grid — we have no
 * real client logos to show, and inventing them would misrepresent the roster.
 */
export function Brands() {
  return (
    <section aria-labelledby="brands-heading" className="u-bay border-b border-[var(--rule)]">
      <div className="u-shell">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 md:mb-14">
          <h2 id="brands-heading" className="u-display u-d4 max-w-[18ch]">
            Brands we have built campaigns with
          </h2>
          <p className="text-[0.72rem] uppercase tracking-[0.12em] text-[color:var(--grey)]">
            Sample roster · 2017—2026
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-px border border-[var(--rule)] bg-[var(--rule)] sm:grid-cols-3 lg:grid-cols-5">
          {brands.map((b, i) => (
            <li key={b.name}>
              <Reveal variant="blur" delay={i * 0.035} duration={0.8}>
                <div className="group relative flex h-full min-h-[8.5rem] flex-col justify-between bg-[var(--ink)] p-5 transition-colors duration-500 hover:bg-[var(--panel)]">
                  <span className="text-[1.02rem] font-semibold leading-tight tracking-[-0.02em] text-[color:var(--bone-dim)] transition-colors duration-500 group-hover:text-[color:var(--signal)]">
                    {b.name}
                  </span>
                  <span className="mt-6 text-[0.68rem] uppercase tracking-[0.12em] text-[color:var(--grey)]">
                    {b.sector}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[0.72rem] text-[color:var(--grey)]">
          Demo site — these are placeholder brands, not real clients.
        </p>
      </div>
    </section>
  );
}
