"use client";

import { Modal, CloseButton } from "@/components/ui/Modal";
import { Portrait } from "@/components/visual/Portrait";
import { PlatformIcon, platformLabel } from "@/components/visual/PlatformIcon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { compact } from "@/lib/utils";
import type { Creator } from "@/data/creators";

export function CreatorModal({
  creator, onClose,
}: { creator: Creator | null; onClose: () => void }) {
  return (
    <Modal
      open={Boolean(creator)}
      onClose={onClose}
      labelledBy="creator-modal-title"
      className="max-w-[64rem] border border-[var(--rule)]"
    >
      {creator && (
        <div className="grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="relative aspect-4/5 md:aspect-auto">
            <Portrait
              seed={creator.slug}
              hues={creator.hues}
              src={creator.image}
              alt={`Generated portrait representing ${creator.name}`}
              className="size-full object-cover"
            />
          </div>

          <div className="flex flex-col p-6 md:p-9">
            <div className="flex items-start justify-between gap-5">
              <div>
                <Badge tone="signal">{creator.category}</Badge>
                <h2 id="creator-modal-title" className="u-display mt-4 text-[clamp(1.8rem,4vw,2.8rem)]">
                  {creator.name}
                </h2>
                <p className="mt-2 text-[0.92rem] text-[color:var(--grey)]">
                  {creator.handle} · {creator.city}
                </p>
              </div>
              <CloseButton onClick={onClose} label="Close profile" />
            </div>

            <p className="u-body mt-6">{creator.bio}</p>

            <dl className="mt-8 grid grid-cols-2 gap-px border border-[var(--rule)] bg-[var(--rule)] sm:grid-cols-4">
              {[
                { t: "Followers", v: compact(creator.followers) },
                { t: "Engagement", v: `${creator.engagement}%`, accent: true },
                { t: "Audience", v: creator.audience.split, small: true },
                { t: "Top markets", v: creator.audience.top, small: true },
              ].map((m) => (
                <div key={m.t} className="bg-[var(--panel)] p-4">
                  <dt className="u-meta text-[0.58rem]">{m.t}</dt>
                  <dd
                    className={
                      m.small
                        ? "mt-2 text-[0.8rem] leading-snug text-[color:var(--bone-dim)]"
                        : `u-num mt-2 text-[1.5rem] ${m.accent ? "text-[color:var(--signal)]" : ""}`
                    }
                  >
                    {m.v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <div>
                <p className="u-meta mb-2.5">Platforms</p>
                <ul className="flex gap-3">
                  {creator.platforms.map((p) => (
                    <li key={p} className="flex items-center gap-1.5 text-[0.8rem] text-[color:var(--bone-dim)]">
                      <PlatformIcon platform={p} className="size-4" />
                      {platformLabel[p]}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="u-meta mb-2.5">Campaigns</p>
                <ul className="flex flex-wrap gap-2">
                  {creator.works.map((w) => (
                    <li key={w}>
                      <Badge tone="line">{w}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-auto pt-9">
              <Button href="/contact" variant="solid">Book this creator</Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
