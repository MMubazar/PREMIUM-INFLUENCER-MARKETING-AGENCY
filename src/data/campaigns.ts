export type Metric = { label: string; value: string; note?: string };

export type Campaign = {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  type: string;
  year: number;
  region: string;
  summary: string;
  /** Case study body */
  challenge: string;
  strategy: string;
  selection: string;
  content: string;
  distribution: string;
  outcome: string;
  services: string[];
  creatorSlugs: string[];
  metrics: Metric[];
  results: Metric[];
  gallery: { caption: string; hues: [number, number]; ratio: "portrait" | "landscape" | "square" }[];
  hues: [number, number];
  /** Drop a file in /public and set this to use real footage instead. */
  video?: string;
  image?: string;
};

/**
 * DEMO PORTFOLIO. Campaigns, clients and every figure below are invented for
 * this template. None of it describes work actually delivered for a client.
 */
export const campaigns: Campaign[] = [
  {
    id: "w01", slug: "midnight-drop", title: "Midnight Drop", client: "Maison Ovren",
    category: "Fashion", type: "Creator-led product launch", year: 2025, region: "Global",
    summary:
      "A capsule collection that went on sale at midnight in six cities, with a different creator holding the countdown in each one.",
    challenge:
      "Maison Ovren had built a waitlist of 40,000 people and no way to turn it into a moment. Previous drops leaked to resale accounts hours early, so the news broke somewhere the brand did not control and the launch read as a restock rather than an event.",
    strategy:
      "We gave the leak away on purpose. Six creators each received the collection ten days early under an embargo that expired at local midnight, city by city, so the story rolled west across a single night and every timezone got its own first look from someone it already trusted.",
    selection:
      "Six creators, one per city, chosen for wardrobe credibility rather than reach — the largest account in the group was not the top performer. Each was briefed on the collection's construction so they could talk about the garment, not the drop.",
    content:
      "Every creator filmed a single unbroken fitting: the box, the first wear, an honest read on the cut. No brand script, no supplied edit, one non-negotiable — the countdown had to be on screen when it hit zero.",
    distribution:
      "Organic posts fired on a staggered clock. Paid amplification followed each post by ninety minutes, targeted only at the waitlist and lookalikes in that city, so spend chased proven engagement rather than guessing at it.",
    outcome:
      "The collection sold through in under four hours and the resale accounts arrived late for the first time. The waitlist grew during the sale rather than after it.",
    services: ["Influencer strategy", "Creator discovery", "Campaign management", "Content amplification"],
    creatorSlugs: ["noor-adeel", "lina-okafor", "elias-nord", "nina-vasquez"],
    metrics: [
      { label: "Reach", value: "2.4M" },
      { label: "Engagement", value: "8.7%" },
      { label: "Sell-through", value: "4 hrs" },
    ],
    results: [
      { label: "Total reach", value: "2.4M", note: "across six markets" },
      { label: "Video views", value: "320K", note: "organic, first 48 hours" },
      { label: "Engagement rate", value: "8.7%", note: "against a 3.1% category benchmark" },
      { label: "Link clicks", value: "94K" },
      { label: "Units sold", value: "6,200", note: "full sell-through" },
    ],
    gallery: [
      { caption: "Fitting, London, 23:51", hues: [338, 18], ratio: "portrait" },
      { caption: "Countdown frame", hues: [12, 340], ratio: "landscape" },
      { caption: "Collection detail", hues: [320, 40], ratio: "square" },
      { caption: "Karachi, first wear", hues: [350, 200], ratio: "portrait" },
    ],
    hues: [338, 16],
  },
  {
    id: "w02", slug: "the-undo-routine", title: "The Undo Routine", client: "Novella Beauty",
    category: "Beauty", type: "Category-challenger campaign", year: 2025, region: "US / AU",
    summary:
      "A skincare brand asked people to use less of its product. The honesty did more for sales than any claim it had run before.",
    challenge:
      "Novella sold a nine-step routine into a market that had turned on nine-step routines. Trust in beauty claims was falling and the brand's own comment sections had become the loudest critic it had.",
    strategy:
      "We reversed the ask. Creators stripped their routine back to three products over eight weeks and filmed the ugly middle — the purge, the flat weeks, the skin that got worse first. The product earned its place by surviving the edit.",
    selection:
      "Two dermatology-literate creators and six mid-tier accounts with unusually high comment-to-like ratios, because the campaign lived or died in the replies.",
    content:
      "Eight weeks of unretouched weekly check-ins, shot in the same light with the same lens. We published the week-four footage nobody wanted to show.",
    distribution:
      "Sequenced across TikTok and Instagram with a single long-form YouTube cut at the end. Paid budget held back entirely until week six, then aimed only at people who had watched a check-in to completion.",
    outcome:
      "Return rate fell, which mattered more to the client than reach. The three-product set outsold the nine-step kit it was cannibalising.",
    services: ["Influencer strategy", "UGC production", "Social campaigns", "Performance analytics"],
    creatorSlugs: ["lina-okafor", "priya-raman"],
    metrics: [
      { label: "Reach", value: "5.1M" },
      { label: "Engagement", value: "9.2%" },
      { label: "Returns", value: "−31%" },
    ],
    results: [
      { label: "Total reach", value: "5.1M" },
      { label: "Video views", value: "1.8M", note: "check-ins watched to completion" },
      { label: "Engagement rate", value: "9.2%" },
      { label: "Return rate", value: "−31%", note: "against prior quarter" },
      { label: "Repeat purchase", value: "+24%" },
    ],
    gallery: [
      { caption: "Week one", hues: [348, 200], ratio: "square" },
      { caption: "Week four, unedited", hues: [312, 42], ratio: "portrait" },
      { caption: "The three-product set", hues: [200, 330], ratio: "landscape" },
      { caption: "Week eight", hues: [340, 30], ratio: "square" },
    ],
    hues: [316, 204],
  },
  {
    id: "w03", slug: "night-shift", title: "Night Shift", client: "Halcyon Drinks",
    category: "Food & Drink", type: "Always-on creator programme", year: 2024, region: "MENA / UK",
    summary:
      "A year-long programme built around the people who are awake when everyone else is not — kitchen crews, night nurses, drivers.",
    challenge:
      "Halcyon's energy drink was read as a gym product in a market where its actual buyers were night-shift workers. The brand was talking to an audience it did not have.",
    strategy:
      "We stopped casting athletes. For twelve months creators rode along with real night shifts — a bakery at 3am, a hospital handover, a long-haul route — and the product appeared where it was genuinely used, in the cupholder, not the gym bag.",
    selection:
      "Food and travel creators with documentary instincts rather than fitness accounts. Half the roster had never taken a brand deal before.",
    content:
      "Twenty-four ride-alongs, one per fortnight, cut long for YouTube and short for TikTok. We paid the workers featured, which set the tone for everything else.",
    distribution:
      "Released on a fixed Thursday-night cadence so the audience learned when to expect it. No paid support for the first quarter — the format had to prove itself unassisted.",
    outcome:
      "Halcyon moved from third to first in convenience-store share across two markets and stopped buying gym sponsorships entirely.",
    services: ["Creator discovery", "Campaign management", "Content amplification", "Brand partnerships"],
    creatorSlugs: ["amara-diallo", "hassan-malik", "riya-mehta"],
    metrics: [
      { label: "Reach", value: "7.8M" },
      { label: "Films", value: "24" },
      { label: "Share", value: "#1" },
    ],
    results: [
      { label: "Total reach", value: "7.8M", note: "twelve months" },
      { label: "Video views", value: "4.2M" },
      { label: "Engagement rate", value: "6.4%" },
      { label: "Retail share", value: "#1", note: "convenience, two markets" },
      { label: "Cost per view", value: "−58%", note: "against paid-media baseline" },
    ],
    gallery: [
      { caption: "Bakery, 03:10", hues: [28, 340], ratio: "landscape" },
      { caption: "Handover", hues: [24, 160], ratio: "portrait" },
      { caption: "Long haul", hues: [14, 46], ratio: "landscape" },
      { caption: "End of shift", hues: [200, 20], ratio: "square" },
    ],
    hues: [24, 168],
  },
  {
    id: "w04", slug: "second-skin", title: "Second Skin", client: "Aperture Athletic",
    category: "Sportswear", type: "UGC engine", year: 2024, region: "Global",
    summary:
      "A production system that turned 60 creators into a permanent content supply line, replacing a studio shoot the client ran twice a year.",
    challenge:
      "Aperture needed 400 assets a quarter for paid social and was getting 40 from a studio at ten times the cost. Everything looked like a campaign because it was one.",
    strategy:
      "We built an engine, not a campaign. Sixty creators on a rolling brief, a shared shot framework loose enough to keep their voice, and a weekly intake that sorted footage by which paid placement it was strong enough to fill.",
    selection:
      "Fitness and fashion creators who already shot their own product content well. We optimised for reliability and range of body type, not follower count.",
    content:
      "Vertical-first, unpolished on purpose, graded to a single LUT so sixty voices still read as one brand.",
    distribution:
      "Straight into paid social. Top-performing organic cuts were licensed and pushed as ads within 72 hours of posting.",
    outcome:
      "Cost per asset fell by four-fifths and the paid account stopped fatiguing, because it never ran out of new material.",
    services: ["UGC production", "Creator discovery", "Performance analytics", "Content amplification"],
    creatorSlugs: ["noor-adeel", "sana-iqbal", "nina-vasquez", "jonah-reyes"],
    metrics: [
      { label: "Assets", value: "1,640" },
      { label: "Cost/asset", value: "−81%" },
      { label: "CTR", value: "+2.4×" },
    ],
    results: [
      { label: "Assets delivered", value: "1,640", note: "four quarters" },
      { label: "Cost per asset", value: "−81%" },
      { label: "Paid CTR", value: "+2.4×", note: "against studio-shot control" },
      { label: "Creative fatigue", value: "−67%", note: "measured as frequency to decay" },
      { label: "Creators retained", value: "54 of 60" },
    ],
    gallery: [
      { caption: "Intake week 12", hues: [160, 40], ratio: "square" },
      { caption: "Shot framework", hues: [184, 300], ratio: "landscape" },
      { caption: "Grade reference", hues: [320, 54], ratio: "portrait" },
      { caption: "Paid cut", hues: [338, 18], ratio: "square" },
    ],
    hues: [168, 300],
  },
  {
    id: "w05", slug: "quiet-machines", title: "Quiet Machines", client: "Tilde Audio",
    category: "Consumer tech", type: "Launch and review programme", year: 2025, region: "NA / EU",
    summary:
      "A headphone launch that gave reviewers full editorial freedom and no approval rights, then published the criticism alongside the praise.",
    challenge:
      "Tilde was a new name in a category where trust is built entirely through independent review, and it had no review history to point at.",
    strategy:
      "We removed every lever the brand normally pulls. No script approval, no embargo on negative findings, no take-downs. In exchange we asked for depth — teardowns, measurements, eight weeks of real use.",
    selection:
      "Four technical reviewers with established methodology and audiences that read spec sheets. We briefed them together so they could compare notes.",
    content:
      "Long-form teardowns and measurement sessions, plus a joint live stream where the engineering lead answered the criticisms on camera.",
    distribution:
      "YouTube-led with written companions on Substack. The brand's own channels republished the critical excerpts, which is what the press picked up.",
    outcome:
      "Two reviewers recommended the product with reservations, and the reservations are what sold it. Pre-orders cleared the first production run.",
    services: ["Brand partnerships", "Influencer strategy", "Campaign management"],
    creatorSlugs: ["theo-brandt", "yuki-tanabe"],
    metrics: [
      { label: "Reach", value: "1.9M" },
      { label: "Watch time", value: "31 min" },
      { label: "Pre-orders", value: "Sold out" },
    ],
    results: [
      { label: "Total reach", value: "1.9M" },
      { label: "Average watch time", value: "31 min", note: "long-form reviews" },
      { label: "Engagement rate", value: "11.6%" },
      { label: "Pre-orders", value: "100%", note: "of first production run" },
      { label: "Earned press", value: "18 outlets" },
    ],
    gallery: [
      { caption: "Teardown", hues: [210, 158], ratio: "landscape" },
      { caption: "Measurement rig", hues: [148, 250], ratio: "square" },
      { caption: "Live answer session", hues: [196, 262], ratio: "landscape" },
      { caption: "Production run one", hues: [220, 12], ratio: "portrait" },
    ],
    hues: [200, 250],
  },
  {
    id: "w06", slug: "pantry-season", title: "Pantry Season", client: "Kindred Foods",
    category: "Grocery", type: "Seasonal social campaign", year: 2024, region: "MENA / UK",
    summary:
      "Thirty days of cooking from what people already had at home, timed to the weeks when grocery budgets are tightest.",
    challenge:
      "Kindred's own-brand range was priced to win and losing anyway, because shoppers did not know what to do with it.",
    strategy:
      "We built the campaign around a constraint rather than a product. Every recipe had to use five things already in a normal pantry, and Kindred's range happened to be four of them.",
    selection:
      "Food creators with genuinely small kitchens. The campaign would have collapsed if it had been filmed in a studio.",
    content:
      "Thirty daily recipes, each under sixty seconds, plus a printable pantry list that the audience asked for and then shared more than the videos.",
    distribution:
      "Daily posting through Ramadan and the weeks after, with the printable pinned to every profile. Paid support targeted only at grocery-adjacent interests.",
    outcome:
      "The range moved from bottom to top shelf in two chains, and the printable is still circulating a year later.",
    services: ["Social campaigns", "Creator discovery", "UGC production"],
    creatorSlugs: ["riya-mehta", "hassan-malik"],
    metrics: [
      { label: "Reach", value: "6.3M" },
      { label: "Saves", value: "412K" },
      { label: "Recipes", value: "30" },
    ],
    results: [
      { label: "Total reach", value: "6.3M" },
      { label: "Saves", value: "412K", note: "the metric the client bought" },
      { label: "Engagement rate", value: "10.4%" },
      { label: "Range velocity", value: "+38%" },
      { label: "Printable downloads", value: "87K" },
    ],
    gallery: [
      { caption: "Day three", hues: [14, 46], ratio: "square" },
      { caption: "Five things", hues: [24, 160], ratio: "landscape" },
      { caption: "The list", hues: [40, 330], ratio: "portrait" },
      { caption: "Day thirty", hues: [28, 340], ratio: "square" },
    ],
    hues: [30, 150],
  },
  {
    id: "w07", slug: "respawn-week", title: "Respawn Week", client: "Orbit Mobility",
    category: "Automotive", type: "Brand awareness", year: 2025, region: "US / MENA",
    summary:
      "An electric vehicle brand sponsored a week of streams by not appearing in them — it paid for the downtime instead.",
    challenge:
      "Orbit needed to reach 18–28 year-olds who were years away from buying a car and allergic to being sold one.",
    strategy:
      "We bought the boring part. Orbit funded the breaks — the stretch, the food, the drive home — and streamers filled that time however they liked, in the car, with the logo never once read aloud from a card.",
    selection:
      "Two large streamers and eleven mid-tier channels across English and Arabic, chosen for chat culture rather than concurrents.",
    content:
      "Unscripted break segments, a charging-stop ritual that the chat named itself, and a single 12-hour charity finale.",
    distribution:
      "Twitch-native, clipped to TikTok by the audience rather than by us. We licensed the best fan clips after the fact.",
    outcome:
      "Unaided brand awareness in the target age band more than doubled, and the chat's name for the charging stop is now in Orbit's app.",
    services: ["Brand partnerships", "Social campaigns", "Content amplification"],
    creatorSlugs: ["dex-oyelaran", "omar-haddad"],
    metrics: [
      { label: "Reach", value: "9.2M" },
      { label: "Live hours", value: "310" },
      { label: "Awareness", value: "+2.1×" },
    ],
    results: [
      { label: "Total reach", value: "9.2M" },
      { label: "Live hours watched", value: "310K" },
      { label: "Fan clips", value: "5,400", note: "audience-made, unpaid" },
      { label: "Unaided awareness", value: "+2.1×", note: "18–28 band" },
      { label: "Charity raised", value: "$186K" },
    ],
    gallery: [
      { caption: "Break segment", hues: [268, 186], ratio: "landscape" },
      { caption: "Charging stop", hues: [276, 34], ratio: "square" },
      { caption: "Chat wall", hues: [186, 300], ratio: "portrait" },
      { caption: "12-hour finale", hues: [250, 20], ratio: "landscape" },
    ],
    hues: [268, 190],
  },
  {
    id: "w08", slug: "off-season", title: "Off Season", client: "Saltmarsh",
    category: "Hospitality", type: "Destination campaign", year: 2024, region: "EU / APAC",
    summary:
      "A coastal hotel group filled its worst four months by selling the weather it had always apologised for.",
    challenge:
      "Saltmarsh ran at 31% occupancy from November to February and discounted harder every year to fix it, which trained guests to wait.",
    strategy:
      "We stopped selling summer badly and started selling winter honestly — storms, empty beaches, fires, nobody there. The price stayed up.",
    selection:
      "Travel creators who shoot in bad weather by choice, plus one furniture restorer whose slow, quiet films set the tone for the whole campaign.",
    content:
      "Four films, one per month, each shot in the worst week of it. No drone establishing shots, no sunset, no group of friends laughing at a table.",
    distribution:
      "Instagram and YouTube, seeded eight weeks ahead of each booking window, with paid support pointed only at markets within a four-hour train ride.",
    outcome:
      "Occupancy rose without a discount for the first time in the group's history, and the winter rate now sits above the spring one.",
    services: ["Influencer strategy", "Campaign management", "Performance analytics"],
    creatorSlugs: ["isla-fenn", "amara-diallo", "camille-obi", "felix-marchetti"],
    metrics: [
      { label: "Occupancy", value: "31→68%" },
      { label: "Reach", value: "3.4M" },
      { label: "Discount", value: "None" },
    ],
    results: [
      { label: "Winter occupancy", value: "68%", note: "from 31%" },
      { label: "Total reach", value: "3.4M" },
      { label: "Direct bookings", value: "+112%" },
      { label: "Average rate", value: "+9%", note: "no discounting" },
      { label: "Engagement rate", value: "7.9%" },
    ],
    gallery: [
      { caption: "November, storm week", hues: [200, 30], ratio: "landscape" },
      { caption: "Empty beach", hues: [210, 40], ratio: "portrait" },
      { caption: "Fire, 16:00", hues: [28, 340], ratio: "square" },
      { caption: "February", hues: [36, 220], ratio: "landscape" },
    ],
    hues: [204, 36],
  },
];

export const getCampaign = (slug: string) => campaigns.find((c) => c.slug === slug);

export const nextCampaign = (slug: string) => {
  const i = campaigns.findIndex((c) => c.slug === slug);
  return campaigns[(i + 1) % campaigns.length];
};

export const campaignCategories = [
  "All",
  ...Array.from(new Set(campaigns.map((c) => c.category))),
];
