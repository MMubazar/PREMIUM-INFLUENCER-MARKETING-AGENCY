import { Button } from "@/components/ui/Button";
import { nav } from "@/data/site";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="u-shell flex min-h-[80svh] flex-col justify-center pb-[var(--bay)] pt-[clamp(7.5rem,12vw,10rem)]">
      <p className="u-meta">Error 404</p>
      <h1 className="u-display u-d1 mt-6 max-w-[14ch]">
        Nothing here yet
      </h1>
      <p className="u-lead mt-7">
        This page has moved, or it never existed. Both happen. Try one of these instead.
      </p>

      <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--rule)] pt-8">
        {[...nav, { label: "Contact", href: "/contact" }].map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              className="text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-[color:var(--grey)] transition-colors hover:text-[color:var(--signal)]"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <Button href="/">Back to the homepage</Button>
      </div>
    </section>
  );
}
