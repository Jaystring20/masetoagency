// The "Brands, artists and creators I've worked with" band on the homepage.
// Names come from the approved About copy. Photos and brand logos are added to
// `image` as soon as each asset is supplied and cleared for use; until then the
// tile renders the name as text.

export type WorkedWithEntry = {
  name: string;
  kind: "talent" | "creator" | "brand";
  /** Bundled photo or logo. Add the import here once the asset is approved. */
  image?: string;
};

export const workedWith: WorkedWithEntry[] = [
  { name: "Peller", kind: "talent" },
  { name: "Jarvis", kind: "talent" },
  { name: "Jo Blaq", kind: "talent" },
  { name: "Regina Daniels", kind: "talent" },
  { name: "Mummy Wa", kind: "creator" },
  { name: "Miss Techy", kind: "creator" },
  { name: "Gilmore", kind: "creator" },
  { name: "Folagbde Banks", kind: "creator" },
  { name: "LG", kind: "brand" },
  { name: "PUBG Mobile", kind: "brand" },
];
