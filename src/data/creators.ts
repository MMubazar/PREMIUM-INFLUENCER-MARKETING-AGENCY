export type Platform = "instagram" | "tiktok" | "youtube" | "twitch" | "substack";

export type CreatorCategory =
  | "Fashion"
  | "Beauty"
  | "Fitness"
  | "Food"
  | "Travel"
  | "Lifestyle"
  | "Tech"
  | "Gaming";

export type Creator = {
  id: string;
  slug: string;
  name: string;
  handle: string;
  category: CreatorCategory;
  city: string;
  followers: number;
  engagement: number;
  platforms: Platform[];
  bio: string;
  /** Two hues drive the generated portrait. Replace `image` to use a photo. */
  hues: [number, number];
  image?: string;
  works: string[];
  audience: { split: string; top: string };
};

/**
 * DEMO ROSTER. Every creator below is fictional and generated for layout
 * purposes — no real person is represented, and no figure is a real result.
 */
export const creators: Creator[] = [
  {
    id: "c01", slug: "noor-adeel", name: "Noor Adeel", handle: "@nooradeel", category: "Fashion",
    city: "Lahore", followers: 1240000, engagement: 7.8, platforms: ["instagram", "tiktok"],
    bio: "Tailoring-obsessed stylist who films fittings in her grandmother's workshop. Builds a whole look from one salvaged fabric and talks through every seam.",
    hues: [338, 18], works: ["Midnight Drop", "Second Skin"], audience: { split: "72% women, 24–34", top: "Pakistan, UAE, UK" },
  },
  {
    id: "c02", slug: "marcus-vale", name: "Marcus Vale", handle: "@marcusvale", category: "Fitness",
    city: "London", followers: 892000, engagement: 6.2, platforms: ["youtube", "instagram"],
    bio: "Former sprint coach. Publishes honest training blocks with the failed weeks left in, which is why brands trust what he endorses.",
    hues: [196, 262], works: ["Ten Weeks Out"], audience: { split: "64% men, 18–34", top: "UK, US, Germany" },
  },
  {
    id: "c03", slug: "lina-okafor", name: "Lina Okafor", handle: "@linaokafor", category: "Beauty",
    city: "New York", followers: 2100000, engagement: 5.4, platforms: ["tiktok", "instagram", "youtube"],
    bio: "Makes editorial beauty legible. One product, one technique, ninety seconds, no jump-cut trickery hiding the result.",
    hues: [312, 42], works: ["Midnight Drop", "The Undo Routine"], audience: { split: "81% women, 18–29", top: "US, Canada, Nigeria" },
  },
  {
    id: "c04", slug: "theo-brandt", name: "Theo Brandt", handle: "@theobrandt", category: "Tech",
    city: "Toronto", followers: 640000, engagement: 8.9, platforms: ["youtube", "substack"],
    bio: "Reviews hardware the way a mechanic talks about engines. Refuses sponsored scripts; writes his own or passes on the brief.",
    hues: [210, 158], works: ["Quiet Machines"], audience: { split: "70% men, 25–44", top: "Canada, US, Australia" },
  },
  {
    id: "c05", slug: "amara-diallo", name: "Amara Diallo", handle: "@amaradiallo", category: "Travel",
    city: "Paris", followers: 1580000, engagement: 6.7, platforms: ["instagram", "youtube"],
    bio: "Shoots cities at 5am before anyone is awake in them. Her location tags reliably move restaurant bookings within a week.",
    hues: [28, 340], works: ["Night Shift", "Off Season"], audience: { split: "58% women, 25–39", top: "France, US, Japan" },
  },
  {
    id: "c06", slug: "riya-mehta", name: "Riya Mehta", handle: "@riyamehta", category: "Food",
    city: "Dubai", followers: 980000, engagement: 9.4, platforms: ["tiktok", "instagram"],
    bio: "Cooks one dish per video with whatever is actually in the fridge. The constraint is the format and the comments are the recipe box.",
    hues: [14, 46], works: ["Pantry Season"], audience: { split: "69% women, 24–38", top: "UAE, India, UK" },
  },
  {
    id: "c07", slug: "dex-oyelaran", name: "Dex Oyelaran", handle: "@dexoyelaran", category: "Gaming",
    city: "Los Angeles", followers: 3200000, engagement: 4.8, platforms: ["twitch", "youtube", "tiktok"],
    bio: "Plays badly on purpose and narrates it brilliantly. Eleven-hour streams where the chat is the co-star.",
    hues: [268, 186], works: ["Respawn Week"], audience: { split: "74% men, 16–27", top: "US, Brazil, Philippines" },
  },
  {
    id: "c08", slug: "sana-iqbal", name: "Sana Iqbal", handle: "@sanaiqbal", category: "Lifestyle",
    city: "Karachi", followers: 520000, engagement: 11.2, platforms: ["instagram", "tiktok"],
    bio: "Documents small-apartment living with a joiner's precision. Highest save-rate on our roster by a distance.",
    hues: [160, 40], works: ["Second Skin", "Small Rooms"], audience: { split: "66% women, 22–34", top: "Pakistan, UAE, Canada" },
  },
  {
    id: "c09", slug: "elias-nord", name: "Elias Nord", handle: "@eliasnord", category: "Fashion",
    city: "London", followers: 760000, engagement: 7.1, platforms: ["instagram", "youtube"],
    bio: "Menswear archivist. Traces a silhouette back forty years before he says whether a new release is any good.",
    hues: [220, 12], works: ["Midnight Drop"], audience: { split: "61% men, 25–40", top: "UK, Italy, US" },
  },
  {
    id: "c10", slug: "priya-raman", name: "Priya Raman", handle: "@priyaraman", category: "Beauty",
    city: "Sydney", followers: 430000, engagement: 10.1, platforms: ["tiktok", "instagram"],
    bio: "Skin-barrier science explained without the lab-coat theatre. Cites the study, then shows eight weeks of her own face.",
    hues: [348, 200], works: ["The Undo Routine"], audience: { split: "79% women, 19–31", top: "Australia, NZ, US" },
  },
  {
    id: "c11", slug: "jonah-reyes", name: "Jonah Reyes", handle: "@jonahreyes", category: "Fitness",
    city: "New York", followers: 1120000, engagement: 5.9, platforms: ["instagram", "tiktok", "youtube"],
    bio: "Trains people who hate training. Deadpan delivery, zero shouting, a following that converts unusually well on gear.",
    hues: [184, 300], works: ["Ten Weeks Out"], audience: { split: "52% women, 27–42", top: "US, Mexico, Spain" },
  },
  {
    id: "c12", slug: "yuki-tanabe", name: "Yuki Tanabe", handle: "@yukitanabe", category: "Tech",
    city: "Toronto", followers: 350000, engagement: 12.4, platforms: ["youtube", "twitch"],
    bio: "Builds absurd machines from consumer parts and explains the engineering on the way. Small audience, enormous influence inside it.",
    hues: [148, 250], works: ["Quiet Machines"], audience: { split: "68% men, 21–35", top: "Canada, US, Japan" },
  },
  {
    id: "c13", slug: "camille-obi", name: "Camille Obi", handle: "@camilleobi", category: "Lifestyle",
    city: "New York", followers: 1870000, engagement: 6.0, platforms: ["instagram", "tiktok", "substack"],
    bio: "Writes a Sunday letter, films the week that produced it. The rare creator whose written work outperforms her video.",
    hues: [40, 330], works: ["Small Rooms", "Off Season"], audience: { split: "76% women, 26–41", top: "US, UK, Canada" },
  },
  {
    id: "c14", slug: "hassan-malik", name: "Hassan Malik", handle: "@hassanmalik", category: "Food",
    city: "Lahore", followers: 2400000, engagement: 7.3, platforms: ["tiktok", "youtube"],
    bio: "Street-food routes filmed in one take on a motorbike. Vendors he features tend to sell out the next day.",
    hues: [24, 160], works: ["Pantry Season", "Night Shift"], audience: { split: "63% men, 18–33", top: "Pakistan, India, UK" },
  },
  {
    id: "c15", slug: "isla-fenn", name: "Isla Fenn", handle: "@islafenn", category: "Travel",
    city: "Sydney", followers: 690000, engagement: 8.2, platforms: ["instagram", "youtube"],
    bio: "Cold-water swimmer, reluctant camera owner. Films places in weather nobody else will shoot in.",
    hues: [200, 30], works: ["Off Season"], audience: { split: "57% women, 28–45", top: "Australia, UK, Norway" },
  },
  {
    id: "c16", slug: "omar-haddad", name: "Omar Haddad", handle: "@omarhaddad", category: "Gaming",
    city: "Dubai", followers: 1450000, engagement: 6.6, platforms: ["twitch", "tiktok"],
    bio: "Arabic-language strategy streams with a teaching bent. Built a community that shows up for launches at 3am local time.",
    hues: [276, 34], works: ["Respawn Week"], audience: { split: "71% men, 17–29", top: "UAE, Saudi Arabia, Egypt" },
  },
  {
    id: "c17", slug: "nina-vasquez", name: "Nina Vásquez", handle: "@ninavasquez", category: "Fashion",
    city: "Los Angeles", followers: 2950000, engagement: 5.1, platforms: ["tiktok", "instagram"],
    bio: "Thrift-to-runway transformations shot in her car park. Started the resale wave three of our clients later built lines around.",
    hues: [320, 54], works: ["Second Skin", "Midnight Drop"], audience: { split: "83% women, 16–28", top: "US, Mexico, UK" },
  },
  {
    id: "c18", slug: "felix-marchetti", name: "Felix Marchetti", handle: "@felixmarchetti", category: "Lifestyle",
    city: "Paris", followers: 410000, engagement: 9.8, platforms: ["instagram", "substack"],
    bio: "Furniture restorer with a camera habit. Long, quiet, unhurried film that performs against every rule of the format.",
    hues: [36, 220], works: ["Small Rooms"], audience: { split: "54% men, 30–48", top: "France, Italy, US" },
  },
];

export const creatorCategories: CreatorCategory[] = [
  "Fashion", "Beauty", "Fitness", "Food", "Travel", "Lifestyle", "Tech", "Gaming",
];

export const getCreator = (slug: string) => creators.find((c) => c.slug === slug);
