/**
 * Single source of brand truth. A client replaces this file — name, accent,
 * navigation, socials, contact — without touching a component.
 */

export const site = {
  name: "Hearsay",
  legalName: "Hearsay Creator Company",
  tagline: "We make people talk about brands.",
  description:
    "Hearsay is an influencer marketing agency. We build creator campaigns that earn conversation instead of buying attention.",
  url: "https://hearsay.example",
  founded: 2017,
  email: "new.business@hearsay.example",
  phone: "+1 (212) 555-0148",
  studios: ["New York", "London", "Dubai"],
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Creators", href: "/creators" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

export const socials = [
  { label: "Instagram", href: "https://instagram.com", short: "IG" },
  { label: "TikTok", href: "https://tiktok.com", short: "TT" },
  { label: "LinkedIn", href: "https://linkedin.com", short: "LI" },
  { label: "YouTube", href: "https://youtube.com", short: "YT" },
] as const;

/** Placeholder marks. Swap for real client logos when they exist. */
export const brands = [
  { name: "Aperture Athletic", sector: "Sportswear" },
  { name: "Novella Beauty", sector: "Cosmetics" },
  { name: "Halcyon Drinks", sector: "Beverage" },
  { name: "Orbit Mobility", sector: "Automotive" },
  { name: "Petrichor", sector: "Fragrance" },
  { name: "Maison Ovren", sector: "Fashion" },
  { name: "Ledger & Co", sector: "Fintech" },
  { name: "Tilde Audio", sector: "Consumer tech" },
  { name: "Saltmarsh", sector: "Hospitality" },
  { name: "Kindred Foods", sector: "Grocery" },
] as const;

export type Brand = (typeof brands)[number];
