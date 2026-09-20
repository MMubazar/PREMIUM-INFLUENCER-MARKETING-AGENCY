import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { WorkIndex } from "@/components/campaigns/WorkIndex";
import { campaigns } from "@/data/campaigns";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Creator campaigns built for launches, categories and always-on programmes. Sample portfolio for this demo build.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        lines={["Campaigns", "that moved", "people."]}
        lede="Eight campaigns, each one written up with what it was meant to do, what we changed, and the number we agreed to be judged on."
        meta={[
          { label: "Campaigns", value: String(campaigns.length) },
          { label: "Categories", value: String(new Set(campaigns.map((c) => c.category)).size) },
          { label: "Years", value: "2017—2026" },
        ]}
      />
      <section className="u-shell pb-[var(--bay)] pt-[clamp(3rem,6vw,5rem)]">
        <WorkIndex />
      </section>
    </>
  );
}
