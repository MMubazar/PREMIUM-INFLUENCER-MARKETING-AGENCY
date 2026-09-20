export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  campaign: string;
  hues: [number, number];
};

/** DEMO. Fictional clients, written to show the layout's voice and length. */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "They talked us out of the campaign we asked for and into a better one in the first meeting. That has never happened to me before and I have been doing this for fifteen years.",
    name: "Dahlia Reyes", role: "VP Brand", company: "Maison Ovren", campaign: "Midnight Drop", hues: [338, 18],
  },
  {
    id: "t2",
    quote:
      "The week-four footage was awful and they published it anyway, because we had agreed we would. Our comment section changed tone permanently after that.",
    name: "Tom Agyeman", role: "Head of Growth", company: "Novella Beauty", campaign: "The Undo Routine", hues: [312, 200],
  },
  {
    id: "t3",
    quote:
      "We were paying a studio for forty assets a quarter. We now get four hundred, they perform better, and our paid team has stopped begging for creative.",
    name: "Priya Venkat", role: "Performance Director", company: "Aperture Athletic", campaign: "Second Skin", hues: [160, 300],
  },
  {
    id: "t4",
    quote:
      "Giving reviewers the right to publish criticism was the single most uncomfortable decision of the launch and the only reason it worked.",
    name: "Erik Lundqvist", role: "Founder", company: "Tilde Audio", campaign: "Quiet Machines", hues: [210, 250],
  },
  {
    id: "t5",
    quote:
      "Four months of the year used to be a write-off. They sold the weather we had spent a decade apologising for, at full rate.",
    name: "Margot Fenwick", role: "Commercial Director", company: "Saltmarsh", campaign: "Off Season", hues: [204, 36],
  },
];
