/**
 * Brand skins.
 *
 * Each one is a handful of custom properties — the surfaces, the single accent,
 * and two knobs that recolour the generated artwork. Nothing else in the
 * codebase knows a skin exists. This is how a client's palette gets applied.
 */
export type Theme = {
  id: string;
  name: string;
  note: string;
  /** Swatch shown in the switcher: [accent, surface]. */
  swatch: [string, string];
};

export const themes: Theme[] = [
  { id: "signal", name: "Signal", note: "The default — hot pink on true black", swatch: ["#ff1f5a", "#edeae3"] },
  { id: "cyanotype", name: "Cyanotype", note: "Electric blue, cooler paper", swatch: ["#4a7bff", "#e6e9f0"] },
  { id: "chlorophyll", name: "Chlorophyll", note: "Acid lime, dark accent text", swatch: ["#b8ff29", "#eaece3"] },
  { id: "maison", name: "Maison", note: "Muted gold — for a conservative brand", swatch: ["#c9a227", "#efe9dc"] },
];

export const defaultTheme = themes[0].id;
