// Portfolio cards, in the order they appear. A card with more than one slide
// becomes a slideshow. Only list work the client has agreed to show.
import gilmore from "@/assets/worked-gilmore.webp";
import jarvis from "@/assets/worked-jarvis.webp";
import joBlaq from "@/assets/worked-jo-blaq.webp";
import lg from "@/assets/worked-lg.webp";
import mamaDeola from "@/assets/worked-mama-deola.webp";
import missTechy from "@/assets/worked-miss-techy.webp";
import mummyWa from "@/assets/worked-mummy-wa.jpg";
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
    tag: "Music",
    title: "A top 10 song in Nigeria",
    line: "At CityPlug, we helped push a song into Nigeria's top 10.",
    detail: { label: "Artist", value: "Jo Blaq" },
    slides: [{ src: joBlaq, name: "Jo Blaq", kind: "photo" }],
  },
  {
    tag: "Creators",
    title: "Peller, Jarvis and Jo Blaq",
    line: "Talent management at CityPlug: strategy, brand deals and growth for some of the country's biggest creators.",
    slides: [
      { src: peller, name: "Peller", kind: "photo" },
      { src: jarvis, name: "Jarvis", kind: "photo" },
      { src: joBlaq, name: "Jo Blaq", kind: "photo" },
    ],
  },
  {
    tag: "Brands",
    title: "LG and PUBG Mobile",
    line: "Creator-led campaigns for two global brands in Nigeria.",
    slides: [
      { src: lg, name: "LG", kind: "logo" },
      { src: pubg, name: "PUBG Mobile", kind: "logo" },
    ],
  },
  {
    tag: "Creators",
    title: "Regina Daniels, Mummy Wa, Miss Techy, Gilmore and Folagbde Banks",
    line: "Creator partnerships and campaigns.",
    slides: [
      { src: regina, name: "Regina Daniels", kind: "photo" },
      { src: mummyWa, name: "Mummy Wa", kind: "photo" },
      { src: missTechy, name: "Miss Techy", kind: "photo" },
      { src: gilmore, name: "Gilmore", kind: "photo" },
      { src: mamaDeola, name: "Folagbde Banks", kind: "photo" },
    ],
  },
];
