import Link from "next/link";
import { Plate } from "@/components/visual/Plate";
import type { Campaign } from "@/data/campaigns";

export function CampaignCard({
  campaign, size = "md",
}: { campaign: Campaign; size?: "md" | "lg" }) {
  return (
    <article className="group h-full">
      <Link href={`/work/${campaign.slug}`} data-cursor="view" className="flex h-full flex-col">
        <div className={`relative overflow-hidden bg-[var(--panel)] ${size === "lg" ? "aspect-4/3" : "aspect-3/2"}`}>
          <Plate
            seed={campaign.slug}
            hues={campaign.hues}
            src={campaign.image}
            variant="aperture"
            alt={`Generated key art for the ${campaign.title} campaign`}
            className="size-full object-cover transition-transform duration-[1100ms] ease-[var(--ease)] group-hover:scale-[1.045]"
          />
          <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/25" />

          <ul className="absolute inset-x-0 bottom-0 flex flex-wrap gap-x-6 gap-y-2 bg-gradient-to-t from-black/85 to-transparent p-4 pt-14">
            {campaign.metrics.map((m) => (
              <li key={m.label}>
                <span className="u-num block text-[1.15rem] leading-none">{m.value}</span>
                <span className="u-meta mt-1.5 block text-[0.56rem]">{m.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-1 flex-col pt-5">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className={`u-display leading-[0.95] ${size === "lg" ? "text-[clamp(1.7rem,3.4vw,2.8rem)]" : "text-[clamp(1.4rem,2.4vw,2rem)]"}`}>
              {campaign.title}
            </h3>
            <span className="u-num shrink-0 text-[0.8rem] text-[color:var(--grey)]">{campaign.year}</span>
          </div>

          <p className="mt-2 text-[0.78rem] uppercase tracking-[0.11em] text-[color:var(--grey)]">
            {campaign.category} · {campaign.type}
          </p>

          <p className="u-body mt-4 text-[0.9rem]">{campaign.summary}</p>

          <span className="mt-5 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[color:var(--bone)]">
            View case study
            <svg viewBox="0 0 18 8" className="h-2 w-[18px]" aria-hidden>
              <g className="transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-1.5">
                <path d="M0 4h16" stroke="currentColor" strokeWidth="1.4" />
                <path d="M12.5 0.5 16 4l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </g>
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}
