import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { InsightsIndex } from "@/components/sections/InsightsIndex";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Writing on creator strategy, briefing, measurement and the parts of influencer marketing that go wrong quietly.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Writing"
        lines={["Notes from", "the middle of", "campaigns."]}
        lede="What we have changed our minds about, usually after it cost us something. No thought leadership, no predictions for next year."
      />
      <section className="u-shell pb-[var(--bay)] pt-[clamp(3rem,6vw,5rem)]">
        <InsightsIndex />
      </section>
    </>
  );
}
