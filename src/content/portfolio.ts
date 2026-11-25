// Portfolio cards, in the order they appear. A card with more than one slide
// becomes a slideshow. Only list work the client has agreed to show.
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

export const portfolioCopy = {
  title: "Our work | Maseto Agency",
  description:
    "Talent management, creator campaigns and brand work by Maseto Agency in Lagos and Nigeria.",
  eyebrow: "Portfolio",
  headline: "Our work",
  intro: "Artists, creators and brands we've helped get noticed.",
  closing: "Got a launch planned?",
  cta: "Book a free call",
  ctaHref: "/#contact",
};

export type PortfolioSlide = {
  src: string;
  /** Who or what is shown; also used as the image's alt text and caption. */
  name: string;
  /** Logos sit on a light panel, uncropped; photos fill the frame. */
  kind: "photo" | "logo";
  /** Shown in the caption after the name, e.g. "Creator" or "Artist". */
  role?: string;
  /** Low-resolution photo: shown near its native size over a soft backdrop
      instead of being stretched to fill the frame. */
  small?: boolean;
};

export type PortfolioCard = {
  tag: string;
  title: string;
  line: string;
  /** Optional extra line, e.g. the artist behind a result. */
  detail?: { label: string; value: string };
  slides: PortfolioSlide[];
};

export const portfolioCards: PortfolioCard[] = [
  {
    tag: "Creators",
    title: "Peller, Jarvis and Jo Blaq",
    line: "Talent management: strategy, brand deals and growth, plus a top 10 song in Nigeria for Jo Blaq.",
    slides: [
      { src: peller, name: "Peller", role: "Creator", kind: "photo" },
      { src: jarvis, name: "Jarvis", role: "Creator", kind: "photo" },
      { src: joBlaq, name: "Jo Blaq", role: "Artist", kind: "photo" },
    ],
  },
  {
    tag: "Brands",
    title: "LG, PUBG Mobile and OneDosh",
    line: "Creator-led campaigns, influencer bookings & brand partnerships.",
    slides: [
      { src: lg, name: "LG", kind: "logo" },
      { src: pubg, name: "PUBG Mobile", kind: "logo" },
      { src: onedosh, name: "OneDosh", kind: "logo" },
    ],
  },
  {
    tag: "Creators",
    title: "Regina Daniels, Mummy Wa, Miss Techy, Gilmore and Folagbde Banks",
    line: "Scripts, partnerships, events & campaigns.",
    slides: [
      { src: regina, name: "Regina Daniels", kind: "photo", small: true },
      { src: mummyWa, name: "Mummy Wa", kind: "photo", small: true },
      { src: missTechy, name: "Miss Techy", kind: "photo", small: true },
      { src: gilmore, name: "Gilmore", kind: "photo", small: true },
      { src: mamaDeola, name: "Folagbde Banks", kind: "photo", small: true },
    ],
  },
];
