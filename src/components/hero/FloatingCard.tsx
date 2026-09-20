import { Portrait } from "@/components/visual/Portrait";
import { PlatformIcon } from "@/components/visual/PlatformIcon";
import { compact } from "@/lib/utils";
import type { Creator } from "@/data/creators";

/** Live creator chip used in the hero composition. */
export function FloatingCard({ creator, className = "" }: { creator: Creator; className?: string }) {
  return (
    <figure
      className={`border border-[var(--rule)] bg-black/55 p-2.5 backdrop-blur-md ${className}`}
    >
      <div className="relative aspect-4/5 overflow-hidden">
        <Portrait
          seed={creator.slug}
          hues={creator.hues}
          alt={`Generated portrait representing ${creator.name}`}
          className="size-full object-cover"
        />
        <span className="absolute left-2 top-2 flex items-center gap-1.5 bg-black/70 px-2 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.12em]">
          <span className="u-live-dot" aria-hidden />
          Live
        </span>
      </div>

      <figcaption className="pt-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[0.82rem] font-semibold">{creator.handle}</span>
          <span className="flex gap-1 text-[color:var(--grey)]">
            {creator.platforms.slice(0, 2).map((p) => (
              <PlatformIcon key={p} platform={p} className="size-3" />
            ))}
          </span>
        </div>
        <dl className="mt-2 flex items-end justify-between gap-3">
          <div>
            <dt className="sr-only">Followers</dt>
            <dd className="u-num text-[1.15rem]">{compact(creator.followers)}</dd>
          </div>
          <div className="text-right">
            <dt className="sr-only">Engagement rate</dt>
            <dd className="u-num text-[1.15rem] text-[color:var(--signal)]">{creator.engagement}%</dd>
          </div>
        </dl>
      </figcaption>
    </figure>
  );
}

export function MetricPlate({
  label, value, note, className = "",
}: { label: string; value: string; note?: string; className?: string }) {
  return (
    <div className={`border border-[var(--rule)] bg-black/55 px-4 py-3 backdrop-blur-md ${className}`}>
      <p className="u-meta text-[0.6rem]">{label}</p>
      <p className="u-num mt-1.5 text-[clamp(1.4rem,2.4vw,2.1rem)]">{value}</p>
      {note && <p className="mt-1 text-[0.68rem] text-[color:var(--grey)]">{note}</p>}
    </div>
  );
}
