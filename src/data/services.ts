export type Service = {
  id: string;
  title: string;
  lede: string;
  body: string;
  deliverables: string[];
  hues: [number, number];
};

export const services: Service[] = [
  {
    id: "01", title: "Influencer strategy", hues: [338, 20],
    lede: "Deciding what a campaign is actually for before anyone is cast.",
    body: "Most creator work fails at the brief, not the execution. We start with the commercial problem — a launch nobody notices, a category that has stopped believing you, a paid account that has run dry — and write the strategy that a creator can genuinely carry.",
    deliverables: ["Category and conversation audit", "Campaign architecture", "Creator brief", "Measurement plan"],
  },
  {
    id: "02", title: "Creator discovery", hues: [196, 300],
    lede: "Finding the right people, which is rarely the biggest ones.",
    body: "We vet on the things that predict performance and the things that prevent disasters: audience overlap, comment quality, save rate, brand-safety history, and whether they can talk about your product without a script. Reach is the last filter we apply, not the first.",
    deliverables: ["Long-list and rationale", "Audience verification", "Brand-safety screening", "Rate benchmarking"],
  },
  {
    id: "03", title: "Campaign management", hues: [24, 160],
    lede: "Contracts, clocks, revisions and the parts nobody enjoys.",
    body: "Briefing, negotiation, usage rights, delivery schedules, approvals, disclosure compliance and payment. One producer owns the campaign end to end, so the creator has a person and you have a single line of sight.",
    deliverables: ["Contracting and usage rights", "Production schedule", "Approval workflow", "FTC / ASA compliance"],
  },
  {
    id: "04", title: "UGC production", hues: [160, 40],
    lede: "A content supply line that outruns your paid account's appetite.",
    body: "Creator-shot, platform-native assets produced on a rolling brief and delivered weekly, graded to hold together as one brand. Built for teams whose media spend eats creative faster than a studio can make it.",
    deliverables: ["Rolling creator roster", "Shot frameworks", "Weekly asset intake", "Licensing and grade"],
  },
  {
    id: "05", title: "Social campaigns", hues: [312, 44],
    lede: "Ideas built for the format instead of adapted into it.",
    body: "Concepts that are native to how people actually watch — a constraint, a series, a running joke, a reason to come back on a fixed day. We design the format first and hang the message on it.",
    deliverables: ["Format development", "Editorial calendar", "Channel strategy", "Community response"],
  },
  {
    id: "06", title: "Brand partnerships", hues: [210, 158],
    lede: "Long-term relationships priced and structured to survive.",
    body: "Ambassadorships, equity and revenue-share deals, co-created product. We negotiate terms that keep a creator invested after the first cheque clears, and structure exits that do not burn the relationship.",
    deliverables: ["Deal structuring", "Ambassador programmes", "Co-created product", "Renewal and exit terms"],
  },
  {
    id: "07", title: "Content amplification", hues: [268, 186],
    lede: "Paid spend that follows proof instead of preceding it.",
    body: "We let organic run first, then put budget behind the posts the audience already chose. Whitelisting, spark ads, creator-handle media buying and the licensing paperwork that makes all of it legal.",
    deliverables: ["Whitelisting setup", "Paid social buying", "Creative rotation", "Usage licensing"],
  },
  {
    id: "08", title: "Performance analytics", hues: [148, 250],
    lede: "Measuring the thing you sell, not the thing that is easy to count.",
    body: "Reach is table stakes and a poor proxy for anything. We agree the commercial metric up front — return rate, sell-through, direct bookings, unaided awareness — and report against it, including when it does not go our way.",
    deliverables: ["Measurement framework", "Incrementality testing", "Live reporting", "Post-campaign review"],
  },
];
