import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { campaigns } from "@/data/campaigns";
import { creators } from "@/data/creators";
import { insights } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const statics = ["", "/work", "/creators", "/services", "/about", "/insights", "/contact"];

  return [
    ...statics.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...campaigns.map((c) => ({ url: `${site.url}/work/${c.slug}`, lastModified: now, priority: 0.7 })),
    ...creators.map((c) => ({ url: `${site.url}/creators/${c.slug}`, lastModified: now, priority: 0.5 })),
    ...insights.map((i) => ({ url: `${site.url}/insights/${i.slug}`, lastModified: new Date(i.date), priority: 0.6 })),
  ];
}
