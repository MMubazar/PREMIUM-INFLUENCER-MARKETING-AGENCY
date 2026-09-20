export type Location = {
  id: string;
  city: string;
  country: string;
  creators: number;
  categories: string[];
  /** Percentage coordinates on the map plate (x, y). */
  x: number;
  y: number;
};

/** DEMO network footprint. Replace with real roster distribution. */
export const locations: Location[] = [
  { id: "nyc", city: "New York", country: "United States", creators: 28, categories: ["Fashion", "Beauty", "Lifestyle"], x: 24, y: 38 },
  { id: "la", city: "Los Angeles", country: "United States", creators: 24, categories: ["Gaming", "Fashion", "Fitness"], x: 10, y: 45 },
  { id: "tor", city: "Toronto", country: "Canada", creators: 9, categories: ["Tech", "Food"], x: 19, y: 29 },
  { id: "ldn", city: "London", country: "United Kingdom", creators: 22, categories: ["Fashion", "Fitness", "Food"], x: 44, y: 26 },
  { id: "par", city: "Paris", country: "France", creators: 12, categories: ["Fashion", "Travel", "Lifestyle"], x: 49, y: 35 },
  { id: "dxb", city: "Dubai", country: "United Arab Emirates", creators: 17, categories: ["Beauty", "Food", "Gaming"], x: 59, y: 51 },
  { id: "khi", city: "Karachi", country: "Pakistan", creators: 12, categories: ["Lifestyle", "Food"], x: 66, y: 45 },
  { id: "lhe", city: "Lahore", country: "Pakistan", creators: 15, categories: ["Fashion", "Food", "Lifestyle"], x: 71, y: 38 },
  { id: "syd", city: "Sydney", country: "Australia", creators: 9, categories: ["Travel", "Beauty", "Fitness"], x: 88, y: 76 },
];
