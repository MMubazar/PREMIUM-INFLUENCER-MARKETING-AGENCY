export type Stat = { value: number; suffix: string; label: string; note?: string; decimals?: number };

/** DEMO figures for the template. Replace with audited agency numbers. */
export const stats: Stat[] = [
  { value: 150, suffix: "+", label: "Creators on the roster", note: "across nine cities" },
  { value: 85, suffix: "+", label: "Campaigns delivered", note: "since 2017" },
  { value: 24, suffix: "M+", label: "People reached" },
  { value: 8.4, suffix: "M+", label: "Engagements earned", decimals: 1 },
  { value: 94, suffix: "%", label: "Clients who renew" },
];
