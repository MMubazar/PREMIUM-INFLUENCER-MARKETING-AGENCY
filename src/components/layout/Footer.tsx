import Link from "next/link";
import { Logo } from "@/components/visual/Logo";
import { TextLink } from "@/components/ui/Button";
import { nav, site, socials } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--rule)] bg-[var(--ink)] text-[color:var(--bone)]">
      {/* Slow chromatic wash — the only ambient motion below the fold */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-45">
        <div
          className="absolute -left-[10%] top-[-30%] size-[46rem] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--signal) 42%, transparent), transparent 68%)", animation: "u-drift 14s ease-in-out infinite" }}
        />
        <div
          className="absolute right-[-12%] bottom-[-40%] size-[38rem] rounded-full blur-[130px]"
          style={{ background: "radial-gradient(circle, hsl(210 90% 55% / 0.3), transparent 70%)", animation: "u-drift 18s ease-in-out infinite reverse" }}
        />
      </div>

      <div className="u-shell relative">
        <div className="border-b border-[var(--rule)] py-[clamp(3.5rem,8vw,7rem)]">
          <p className="u-meta mb-6">Next campaign</p>
          <Link href="/contact" className="group block" data-cursor="explore">
            <span className="u-display u-d2 block transition-colors duration-500 group-hover:text-[color:var(--signal)]">
              Let&rsquo;s work
              <br />
              together
            </span>
          </Link>
          <p className="u-body mt-8">
            Briefs, budgets and bad ideas all welcome. We reply to everything within two working days.
          </p>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo className="text-[2rem]" />
            <p className="u-body mt-5 max-w-[34ch] text-sm">{site.description}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="u-meta mb-5">Pages</h2>
            <ul className="space-y-3">
              {[...nav, { label: "Contact", href: "/contact" }].map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="text-sm text-[color:var(--bone-dim)] transition-colors hover:text-[color:var(--bone)]">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="u-meta mb-5">Social</h2>
            <ul className="space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer noopener" className="text-sm text-[color:var(--bone-dim)] transition-colors hover:text-[color:var(--bone)]">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="u-meta mb-5">New business</h2>
            <a href={`mailto:${site.email}`} className="block text-sm text-[color:var(--bone-dim)] transition-colors hover:text-[color:var(--bone)]">
              {site.email}
            </a>
            <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="mt-3 block text-sm text-[color:var(--bone-dim)] transition-colors hover:text-[color:var(--bone)]">
              {site.phone}
            </a>
            <p className="mt-5 text-sm text-[color:var(--grey)]">{site.studios.join(" · ")}</p>
            <TextLink href="/contact" className="mt-6 text-[color:var(--bone)]">Start a campaign</TextLink>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--rule)] py-7 text-[0.72rem] text-[color:var(--grey)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.legalName}. Demo site — all creators, campaigns and figures are fictional.</p>
          <p className="flex items-center gap-2">
            <span className="u-live-dot" aria-hidden />
            Accepting briefs for Q1
          </p>
        </div>
      </div>
    </footer>
  );
}
