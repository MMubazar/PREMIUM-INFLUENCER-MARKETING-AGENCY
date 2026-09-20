import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";
import { site, socials } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a campaign brief. We reply to everything within two working days.",
};

export default function ContactPage() {
  return (
    <section className="u-shell pb-[var(--bay)] pt-[clamp(7.5rem,12vw,10rem)]">
      <p className="u-meta">New business</p>
      <TextReveal as="h1" className="u-display u-d1 mt-6" lines={["Ready to make", "some noise?"]} />

      <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
        <Reveal variant="up" delay={0.12}>
          <ContactForm />
        </Reveal>

        <Reveal variant="up" delay={0.2}>
          <div className="lg:pl-10">
            <p className="u-lead">
              Tell us the commercial problem rather than the campaign you have in mind. It is a
              shorter conversation and a better brief.
            </p>

            <dl className="mt-12 space-y-8 border-t border-[var(--rule)] pt-9">
              <div>
                <dt className="u-meta">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${site.email}`} className="text-[1.05rem] transition-colors hover:text-[color:var(--signal)]">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="u-meta">Phone</dt>
                <dd className="mt-2">
                  <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="text-[1.05rem] transition-colors hover:text-[color:var(--signal)]">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="u-meta">Studios</dt>
                <dd className="mt-2 text-[1.05rem]">{site.studios.join(" · ")}</dd>
              </div>
              <div>
                <dt className="u-meta">Social</dt>
                <dd className="mt-3 flex flex-wrap gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rounded-full border border-[var(--rule)] px-4 py-2 text-[0.75rem] uppercase tracking-[0.1em] text-[color:var(--bone-dim)] transition-colors hover:border-[var(--signal)] hover:text-[color:var(--signal)]"
                    >
                      {s.label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>

            <p className="mt-12 text-[0.78rem] leading-relaxed text-[color:var(--grey)]">
              We answer every brief, including the ones we are wrong for — usually with two
              agencies who would be a better fit.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
