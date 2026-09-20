"use client";

import { useState } from "react";
import { Plate } from "@/components/visual/Plate";
import { Portrait } from "@/components/visual/Portrait";
import { getCreator } from "@/data/creators";
import { Modal, CloseButton } from "@/components/ui/Modal";
import { PlatformIcon } from "@/components/visual/PlatformIcon";
import { Reveal } from "@/components/animations/Reveal";
import { socialPosts, type SocialPost } from "@/data/social";

const ratio = { portrait: "aspect-4/5", square: "aspect-square", tall: "aspect-9/16" } as const;

/**
 * Still posts show the creator; motion posts show the campaign artwork. The mix
 * is what stops the wall reading as twelve of the same abstract tile.
 */
function Media({ post, className }: { post: SocialPost; className?: string }) {
  const creator = getCreator(post.creatorSlug);
  if (!post.motion && creator) {
    return (
      <Portrait
        seed={creator.slug}
        hues={creator.hues}
        src={creator.image}
        alt={`Generated portrait representing ${creator.name}`}
        className={className}
      />
    );
  }
  return <Plate seed={post.id} hues={post.hues} variant={post.id.length % 2 ? "field" : "aperture"} alt="" className={className} />;
}

export function SocialWall() {
  const [open, setOpen] = useState<SocialPost | null>(null);

  return (
    <section aria-labelledby="wall-heading" className="u-bay border-b border-[var(--rule)]">
      <div className="u-shell">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <h2 id="wall-heading" className="u-display u-d3 max-w-[14ch]">
            Out in the feed
          </h2>
          <p className="u-body max-w-[34ch] text-[0.92rem]">
            Creator-owned posts from campaigns in market. Sample media stands in for the
            real thing on this demo build.
          </p>
        </div>

        <ul className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
          {socialPosts.map((p, i) => (
            <li key={p.id} className="mb-3 break-inside-avoid md:mb-4">
              <Reveal variant="scale" delay={(i % 4) * 0.05} duration={0.85}>
                <button
                  type="button"
                  onClick={() => setOpen(p)}
                  data-cursor={p.motion ? "play" : "view"}
                  className="group relative block w-full overflow-hidden bg-[var(--panel)] text-left"
                  aria-label={`Open post by ${p.creator}: ${p.caption}`}
                >
                  <div className={ratio[p.ratio]}>
                    <Media post={p} className="size-full object-cover transition-transform duration-[1000ms] ease-[var(--ease)] group-hover:scale-[1.06]" />
                  </div>

                  <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 bg-black/60 px-2 py-1 text-[color:var(--bone)] backdrop-blur-sm">
                    <PlatformIcon platform={p.platform === "story" ? "instagram" : p.platform} className="size-3" />
                    {p.motion && <span className="u-meta text-[0.5rem] text-[color:var(--bone)]">Reel</span>}
                  </span>

                  <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/90 to-transparent p-3 pt-10 opacity-0 transition-all duration-500 ease-[var(--ease)] group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="block truncate text-[0.78rem] font-semibold">{p.handle}</span>
                    <span className="mt-1 flex items-center gap-1.5 text-[0.7rem] text-[color:var(--bone-dim)]">
                      <svg viewBox="0 0 24 24" className="size-3" aria-hidden>
                        <path d="M12 21s-8-4.9-8-10a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.1-8 10-8 10Z" fill="var(--signal)" />
                      </svg>
                      {p.likes}
                    </span>
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Modal open={Boolean(open)} onClose={() => setOpen(null)} labelledBy="post-title" className="max-w-[52rem] border border-[var(--rule)]">
        {open && (
          <div className="grid sm:grid-cols-[minmax(0,1fr)_16rem]">
            <div className={`relative ${ratio[open.ratio]} sm:aspect-auto sm:min-h-[28rem]`}>
              <Media post={open} className="size-full object-cover" />
            </div>
            <div className="flex flex-col p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="u-meta text-[0.58rem]">{open.platform}</p>
                  <h2 id="post-title" className="mt-2 text-[1.1rem] font-semibold">{open.creator}</h2>
                  <p className="text-[0.85rem] text-[color:var(--grey)]">{open.handle}</p>
                </div>
                <CloseButton onClick={() => setOpen(null)} label="Close post" />
              </div>
              <p className="u-body mt-6 text-[0.92rem]">{open.caption}</p>
              <p className="mt-auto pt-8 text-[0.78rem] text-[color:var(--grey)]">{open.likes} likes · sample post</p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
