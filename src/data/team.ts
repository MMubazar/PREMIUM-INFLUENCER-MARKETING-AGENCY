export type TeamMember = {
  id: string;
  name: string;
  role: string;
  city: string;
  note: string;
  hues: [number, number];
};

/** DEMO. Fictional people — replace with the real team. */
export const team: TeamMember[] = [
  { id: "p1", name: "Anika Bhatt", role: "Founder & Creative Director", city: "New York", note: "Built the agency out of a group chat of forty creators in 2017.", hues: [338, 20] },
  { id: "p2", name: "Callum Reeve", role: "Strategy Lead", city: "London", note: "Ex-planner. Writes the brief everyone else argues with.", hues: [200, 262] },
  { id: "p3", name: "Zara Al-Mansoori", role: "Head of Creator Partnerships", city: "Dubai", note: "Negotiates the deals and defends the creators in them.", hues: [24, 160] },
  { id: "p4", name: "Jonas Ekwueme", role: "Campaign Director", city: "New York", note: "Runs the clock. Has never missed a drop window.", hues: [268, 40] },
  { id: "p5", name: "Mei-Ling Chow", role: "Executive Producer", city: "Toronto", note: "Turns sixty creators' footage into one coherent brand.", hues: [148, 320], },
  { id: "p6", name: "Rafi Suleman", role: "Head of Measurement", city: "Lahore", note: "The person who tells clients when a campaign did not work.", hues: [196, 36] },
];
