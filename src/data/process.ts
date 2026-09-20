export type Step = {
  id: string;
  title: string;
  duration: string;
  text: string;
  detail: string[];
  hues: [number, number];
};

export const process: Step[] = [
  { id: "01", title: "Discover", duration: "Week 1", hues: [338, 20],
    text: "We start with the commercial problem and the conversation already happening around it, not with a creator list.",
    detail: ["Category and comment audit", "Audience conversation mapping", "Commercial metric agreed"] },
  { id: "02", title: "Strategize", duration: "Week 2", hues: [200, 262],
    text: "One idea, written as a format a creator can carry — a constraint, a series, a reason to return.",
    detail: ["Campaign architecture", "Format development", "Budget and channel split"] },
  { id: "03", title: "Match", duration: "Weeks 3–4", hues: [24, 160],
    text: "Casting against fit, comment quality and brand safety. Reach is applied last, as a filter rather than a target.",
    detail: ["Long-list and vetting", "Audience verification", "Rate negotiation and contracting"] },
  { id: "04", title: "Create", duration: "Weeks 5–7", hues: [160, 320],
    text: "Creators shoot in their own voice against a brief short enough to survive their edit.",
    detail: ["Briefing and kick-off", "Production and revisions", "Compliance and disclosure"] },
  { id: "05", title: "Amplify", duration: "Weeks 8–10", hues: [268, 186],
    text: "Organic runs first. Paid follows the posts the audience already chose, through the creator's own handle.",
    detail: ["Publishing sequence", "Whitelisting and spark ads", "Creative rotation"] },
  { id: "06", title: "Measure", duration: "Weeks 11–12", hues: [148, 250],
    text: "Reported against the number agreed in week one, including the campaigns that did not clear it.",
    detail: ["Incrementality read", "Commercial metric report", "Roster review and renewals"] },
];
