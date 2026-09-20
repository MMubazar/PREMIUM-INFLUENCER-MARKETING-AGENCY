export type SocialPost = {
  id: string;
  platform: "instagram" | "tiktok" | "youtube" | "story";
  creator: string;
  handle: string;
  creatorSlug: string;
  caption: string;
  likes: string;
  ratio: "portrait" | "square" | "tall";
  hues: [number, number];
  motion?: boolean;
};

/** DEMO wall. Swap `hues` plates for real media when assets exist. */
export const socialPosts: SocialPost[] = [
  { id: "s1", platform: "tiktok", creator: "Nina Vásquez", handle: "@ninavasquez", creatorSlug: "nina-vasquez", caption: "Car park to runway, take fourteen.", likes: "412K", ratio: "tall", hues: [320, 54], motion: true },
  { id: "s2", platform: "instagram", creator: "Noor Adeel", handle: "@nooradeel", creatorSlug: "noor-adeel", caption: "The seam my grandmother would have redone.", likes: "88K", ratio: "portrait", hues: [338, 18] },
  { id: "s3", platform: "youtube", creator: "Theo Brandt", handle: "@theobrandt", creatorSlug: "theo-brandt", caption: "Teardown: what the spec sheet leaves out.", likes: "31K", ratio: "square", hues: [210, 158], motion: true },
  { id: "s4", platform: "story", creator: "Riya Mehta", handle: "@riyamehta", creatorSlug: "riya-mehta", caption: "Five things. Nothing bought.", likes: "12K", ratio: "portrait", hues: [14, 46] },
  { id: "s5", platform: "tiktok", creator: "Lina Okafor", handle: "@linaokafor", creatorSlug: "lina-okafor", caption: "Week four. I'm not editing this one.", likes: "640K", ratio: "tall", hues: [312, 42], motion: true },
  { id: "s6", platform: "instagram", creator: "Isla Fenn", handle: "@islafenn", creatorSlug: "isla-fenn", caption: "Nobody here in November. That's the point.", likes: "54K", ratio: "square", hues: [200, 30] },
  { id: "s7", platform: "youtube", creator: "Dex Oyelaran", handle: "@dexoyelaran", creatorSlug: "dex-oyelaran", caption: "Hour eleven. Chat named the charging stop.", likes: "203K", ratio: "portrait", hues: [268, 186], motion: true },
  { id: "s8", platform: "instagram", creator: "Felix Marchetti", handle: "@felixmarchetti", creatorSlug: "felix-marchetti", caption: "Forty minutes on one joint.", likes: "27K", ratio: "portrait", hues: [36, 220] },
  { id: "s9", platform: "tiktok", creator: "Hassan Malik", handle: "@hassanmalik", creatorSlug: "hassan-malik", caption: "One take, three stops, no helmet cam.", likes: "890K", ratio: "tall", hues: [24, 160], motion: true },
  { id: "s10", platform: "story", creator: "Sana Iqbal", handle: "@sanaiqbal", creatorSlug: "sana-iqbal", caption: "Everything in this room folds.", likes: "9K", ratio: "square", hues: [160, 40] },
  { id: "s11", platform: "instagram", creator: "Amara Diallo", handle: "@amaradiallo", creatorSlug: "amara-diallo", caption: "05:10, before the city.", likes: "119K", ratio: "portrait", hues: [28, 340] },
  { id: "s12", platform: "youtube", creator: "Yuki Tanabe", handle: "@yukitanabe", creatorSlug: "yuki-tanabe", caption: "I built this from three dead laptops.", likes: "44K", ratio: "square", hues: [148, 250], motion: true },
];
