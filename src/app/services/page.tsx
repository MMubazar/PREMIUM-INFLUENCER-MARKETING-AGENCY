import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Influencer strategy, creator discovery, campaign management, UGC production, social campaigns, brand partnerships, amplification and performance analytics.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        lines={["Eight things,", "done properly."]}
        lede="Offered separately or as one programme. Most clients start with a single campaign and add the rest once the first one clears its number."
        meta={[
          { label: "Typical campaign", value: "12 weeks" },
          { label: "Always-on from", value: "6 months" },
          { label: "Studios", value: "3" },
        ]}
      />

      <Services full />
      <Process />

      <section className="u-shell u-bay">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="u-display u-d2 max-w-[16ch]">Not sure which one you need?</h2>
          <Button href="/contact">Tell us the problem</Button>
        </div>
      </section>
    </>
  );
}
