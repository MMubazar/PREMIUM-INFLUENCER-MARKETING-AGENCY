export type Insight = {
  id: string;
  slug: string;
  title: string;
  standfirst: string;
  category: "Strategy" | "Creators" | "Measurement" | "Craft";
  readingTime: number;
  date: string;
  author: string;
  hues: [number, number];
  body: { heading?: string; text: string }[];
  pull?: string;
};

/** DEMO editorial. Written as sample content for the template. */
export const insights: Insight[] = [
  {
    id: "i1", slug: "micro-creators", title: "The smallest account in the room usually wins",
    standfirst:
      "Reach is the cheapest thing a creator sells you and the least predictive thing you can buy. Here is what we look at instead.",
    category: "Strategy", readingTime: 6, date: "2025-11-04", author: "Callum Reeve", hues: [338, 200],
    pull: "A million people who scroll past is worth less than forty thousand who reply.",
    body: [
      { text: "Every brief we receive has a follower floor in it. It is almost always the wrong number to be optimising against, and it is usually the first thing we argue about." },
      { heading: "What follower count actually tells you", text: "It tells you how many people once tapped a button. It does not tell you how many watch, how many finish, how many trust the recommendation, or how many will still be there when the creator posts something unsponsored on a Tuesday. Those are four different audiences and only the last one buys anything." },
      { heading: "The four numbers we open with", text: "Comment-to-like ratio, because replies cost effort. Save rate, because saving is intent. Completion on unsponsored posts, because it sets the ceiling for sponsored ones. And the gap between the two, because a creator whose sponsored work drops 60% in completion is telling you exactly what their audience thinks of their endorsements." },
      { heading: "Where scale still matters", text: "It matters for awareness campaigns with a short window and a broad target, and it matters when the creative itself is the message rather than the recommendation. Buy reach when you need reach. Just stop buying it when what you actually need is a reason to believe." },
      { text: "The practical version: build the roster from the bottom up. Find the people whose audiences argue with them in the comments, then add scale on top if the budget needs spending." },
    ],
  },
  {
    id: "i2", slug: "native-campaigns", title: "Briefs that survive contact with a creator",
    standfirst:
      "The brief is where most creator campaigns are lost. Ours got shorter every year for eight years and the work got better.",
    category: "Craft", readingTime: 5, date: "2025-09-18", author: "Anika Bhatt", hues: [24, 300],
    pull: "If a creator can only deliver your brief by reading it aloud, it is not a brief. It is a script.",
    body: [
      { text: "A brand brief and a creator brief are different documents with different jobs, and treating them as the same thing is how you end up paying market rate for an advert that nobody watches." },
      { heading: "Cut the talking points", text: "Three mandatories is the limit. Past that, the creator starts performing compliance instead of enthusiasm, and the audience — who has watched this person every day for two years — hears it immediately." },
      { heading: "Brief the product, not the post", text: "Tell them how it is made, what it costs to make, what it does badly and who it is not for. Creators who understand a product can talk about it for ninety seconds without notes. Creators who only have talking points cannot get past thirty." },
      { heading: "Leave the format alone", text: "You are hiring someone who has spent years learning what works on their channel. Specifying the edit is the most expensive way to make worse content." },
      { text: "The test we use: hand the brief to a creator who has never heard of the brand and ask them to describe the product back. If they reach for the document, rewrite it." },
    ],
  },
  {
    id: "i3", slug: "social-commerce", title: "Social commerce is a distribution change, not a marketing one",
    standfirst:
      "Treating live shopping and in-app checkout as a channel to post into is why most brands see nothing from them.",
    category: "Strategy", readingTime: 7, date: "2025-07-29", author: "Zara Al-Mansoori", hues: [312, 160],
    body: [
      { text: "When checkout moves inside the app, the thing that changes is not your content calendar. It is your inventory logic, your margin structure and who owns the customer relationship afterwards." },
      { heading: "The margin conversation comes first", text: "Platform fees, creator commission and returns on impulse purchases stack up fast. We have watched brands celebrate a sold-out live stream that lost money on every unit. Run the unit economics before the creative brief." },
      { heading: "Stock is the campaign", text: "A creator-driven sell-out is a failure if the restock is six weeks away. The audience's attention does not wait, and the second drop never performs like the first. Plan depth for the tail, not just the spike." },
      { heading: "You are renting the customer", text: "In-app checkout usually means the platform keeps the data. Decide in advance what you are willing to trade for the convenience, and build a reason for the customer to come back to you directly." },
      { text: "None of this makes social commerce a bad bet. It makes it an operations project with a marketing surface, which is a different thing to staff for." },
    ],
  },
  {
    id: "i4", slug: "ugc-vs-influencer", title: "UGC and influencer content are not interchangeable",
    standfirst:
      "One buys you an endorsement. The other buys you raw material. Confusing them wastes both budgets.",
    category: "Craft", readingTime: 4, date: "2025-05-12", author: "Mei-Ling Chow", hues: [160, 40],
    pull: "You are either buying someone's audience or buying their camera. Decide which before you negotiate.",
    body: [
      { text: "The two get bundled into one line item constantly, and then underperform for reasons that look mysterious but are entirely structural." },
      { heading: "Influencer content buys trust", text: "The value sits in the relationship between a specific person and their audience. It is expensive because it is not transferable, it works on that person's channel, and it decays if you use it too often." },
      { heading: "UGC buys volume and freshness", text: "The value sits in the footage. It goes into your paid account, it does not need an audience attached, and it is priced per asset rather than per post. A UGC creator with two thousand followers can be the best hire on the campaign." },
      { heading: "Where brands lose money", text: "Paying influencer rates for footage they will only run as ads, or expecting UGC rates to buy an endorsement from someone with a real audience. Both happen weekly." },
      { text: "Write them as two lines in the budget, brief them differently, and measure them against different numbers." },
    ],
  },
  {
    id: "i5", slug: "measuring-influence", title: "Agree the number before you agree the fee",
    standfirst:
      "Most post-campaign arguments are really arguments about a metric that nobody defined in week one.",
    category: "Measurement", readingTime: 6, date: "2025-03-02", author: "Rafi Suleman", hues: [148, 250],
    body: [
      { text: "We have never had a difficult end-of-campaign conversation that could not be traced back to an unwritten assumption about what success meant." },
      { heading: "Reach is a diagnostic, not a result", text: "It tells you whether distribution worked. It cannot tell you whether the campaign did. Report it, never sell on it." },
      { heading: "Pick the commercial number", text: "Return rate. Sell-through. Direct bookings. Unaided awareness in a defined age band. Repeat purchase at ninety days. One number, written down, signed off before a creator is contacted." },
      { heading: "Build a holdout", text: "A geographic or audience holdout costs a slice of the budget and is the only thing that turns a correlation into an argument you can take to a CFO. Skip it and every result you report is contestable." },
      { text: "The uncomfortable half of this: if you agree the number, you also have to report it when it goes badly. That is the deal, and it is why the good client relationships survive a bad quarter." },
    ],
  },
  {
    id: "i6", slug: "creator-burnout", title: "Your roster is a supply chain and it is exhausted",
    standfirst:
      "Always-on programmes break creators quietly, months before the content shows it. What we changed after breaking a few.",
    category: "Creators", readingTime: 5, date: "2024-12-09", author: "Anika Bhatt", hues: [268, 30],
    pull: "The content quality drops about six weeks after the creator stops enjoying it, which is far too late to notice.",
    body: [
      { text: "Always-on sounds efficient when you write it into a plan. In practice it asks one person to be consistently interesting on a schedule set by someone else's media calendar." },
      { heading: "The signs, in order", text: "Delivery slips by a day. Then the captions get shorter. Then they film three weeks in one afternoon. By the time the engagement rate moves, you are two months past the point where it was fixable." },
      { heading: "What we changed", text: "Fortnightly cadence instead of weekly as the default. Two scheduled fallow months a year, paid. A hard ceiling on revisions in the contract, because unlimited revisions are the single biggest driver of resentment we have measured." },
      { heading: "Rotate rather than replace", text: "A roster of twelve rotating through six active slots outperforms six people running continuously, costs the same, and does not end with a public falling-out." },
      { text: "Creators are not a channel you buy. They are a supply chain with one human node, and supply chains need slack designed into them." },
    ],
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);
export const insightCategories = ["All", "Strategy", "Creators", "Measurement", "Craft"] as const;
