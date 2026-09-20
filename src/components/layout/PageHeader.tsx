import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";

export function PageHeader({
  eyebrow, lines, lede, meta, children,
}: {
  eyebrow: string;
  lines: React.ReactNode[];
  lede?: string;
  meta?: { label: string; value: string }[];
  children?: React.ReactNode;
}) {
  return (
    <header className="u-shell border-b border-[var(--rule)] pb-[clamp(2.5rem,5vw,4.5rem)] pt-[clamp(7.5rem,12vw,11rem)]">
      <p className="u-meta">{eyebrow}</p>

      <TextReveal as="h1" className="u-display u-d1 mt-6" lines={lines} />

      {(lede || meta) && (
        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-end md:gap-16">
          {lede && (
            <Reveal variant="up" delay={0.15}>
              <p className="u-lead">{lede}</p>
            </Reveal>
          )}
          {meta && (
            <Reveal variant="up" delay={0.22}>
              <dl className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
                {meta.map((m) => (
                  <div key={m.label}>
                    <dt className="u-meta text-[0.6rem]">{m.label}</dt>
                    <dd className="u-num mt-2 text-[1.5rem]">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </div>
      )}

      {children}
    </header>
  );
}
