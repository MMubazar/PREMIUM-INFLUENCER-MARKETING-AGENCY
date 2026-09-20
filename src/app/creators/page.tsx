import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CreatorGrid } from "@/components/creators/CreatorGrid";
import { CreatorMap } from "@/components/sections/CreatorMap";
import { creators } from "@/data/creators";

export const metadata: Metadata = {
  title: "Creators",
  description:
    "A roster of creators vetted on comment quality, save rate and brand safety — not follower count. Sample roster for this demo build.",
};

export default function CreatorsPage() {
  const avg = (creators.reduce((n, c) => n + c.engagement, 0) / creators.length).toFixed(1);

  return (
    <>
      <PageHeader
        eyebrow="The roster"
        lines={["The people", "behind the", "influence."]}
        lede="We vet on the things that predict performance: comment quality, save rate, completion on unsponsored posts, and whether they can talk about a product without a script."
        meta={[
          { label: "On the roster", value: "150+" },
          { label: "Cities", value: "9" },
          { label: "Median engagement", value: `${avg}%` },
        ]}
      />

      <section className="u-shell pb-[var(--bay)] pt-[clamp(3rem,6vw,5rem)]">
        <CreatorGrid />
      </section>

      <CreatorMap />
    </>
  );
}
