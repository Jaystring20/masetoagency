// The "Brands, artists and creators I've worked with" band on the homepage.
// Photos and brand logos supplied by the client; names come from the approved
// About copy. The LG, PUBG and OneDosh logos have transparent backgrounds so
// they sit directly on the light tiles; LG is cropped to its round emblem
// because the uploaded wordmark was clipped.

import gilmore from "@/assets/worked-gilmore.webp";
import jarvis from "@/assets/worked-jarvis.webp";
import joBlaq from "@/assets/worked-jo-blaq.webp";
import lg from "@/assets/worked-lg.webp";
import mamaDeola from "@/assets/worked-mama-deola.webp";
import missTechy from "@/assets/worked-miss-techy.webp";
import mummyWa from "@/assets/worked-mummy-wa.jpg";
import onedosh from "@/assets/worked-onedosh.webp";
import peller from "@/assets/worked-peller.webp";
import pubg from "@/assets/worked-pubg.webp";
import regina from "@/assets/worked-regina.webp";

export type WorkedWithEntry = {
  name: string;
  kind: "talent" | "creator" | "brand";
  /** Bundled photo or logo supplied by the client. */
  image?: string;
};

export const workedWith: WorkedWithEntry[] = [
  { name: "Peller", kind: "talent", image: peller },
  { name: "Jarvis", kind: "talent", image: jarvis },
  { name: "Jo Blaq", kind: "talent", image: joBlaq },
  { name: "Regina Daniels", kind: "talent", image: regina },
  { name: "Mummy Wa", kind: "creator", image: mummyWa },
  { name: "Miss Techy", kind: "creator", image: missTechy },
  { name: "Gilmore", kind: "creator", image: gilmore },
  { name: "Folagbde Banks", kind: "creator", image: mamaDeola },
  { name: "LG", kind: "brand", image: lg },
  { name: "PUBG Mobile", kind: "brand", image: pubg },
  { name: "OneDosh", kind: "brand", image: onedosh },
];
