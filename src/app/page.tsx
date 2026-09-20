import { Hero } from "@/components/hero/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Brands } from "@/components/sections/Brands";
import { Manifesto } from "@/components/sections/Manifesto";
import { Services } from "@/components/sections/Services";
import { CreatorRail } from "@/components/sections/CreatorRail";
import { CampaignShowcase } from "@/components/campaigns/CampaignShowcase";
import { Results } from "@/components/sections/Results";
import { Process } from "@/components/sections/Process";
import { SocialWall } from "@/components/sections/SocialWall";
import { CreatorMap } from "@/components/sections/CreatorMap";
import { Testimonials } from "@/components/sections/Testimonials";
import { InsightsTeaser } from "@/components/sections/InsightsTeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Brands />
      <Manifesto />
      <Services />
      <CreatorRail />
      <CampaignShowcase />
      <Results />
      <Process />
      <SocialWall />
      <CreatorMap />
      <Testimonials />
      <InsightsTeaser />
    </>
  );
}
