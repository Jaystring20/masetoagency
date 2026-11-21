// Portfolio cards. Only work whose details are already public or agreed by the client.
// Held back until verified: the "top 10 song in Nigeria" result (needs dated evidence and Toby's approval).
import peller from "@/assets/worked-peller.webp";
import regina from "@/assets/worked-regina.webp";
import lg from "@/assets/worked-lg.webp";

export const portfolioCopy = {
  title: "Our work | Maseto Agency",
  description:
    "Talent management, creator campaigns and brand work by Maseto Agency in Lagos and Nigeria.",
  eyebrow: "Portfolio",
  headline: "Our work",
  intro: "Artists, creators and brands we've helped get noticed.",
  cta: "Talk to us on WhatsApp",
  closing: "Got a launch planned?",
  whatsappIntro: "Hi Maseto, I'd like to talk about a launch or campaign.",
};

export type PortfolioCard = {
  tag: string;
  title: string;
  line: string;
  image: string;
  alt: string;
};

export const portfolioCards: PortfolioCard[] = [
  {
    tag: "Creators",
    title: "Peller, Jarvis and Jo Blaq",
    line: "Talent management: strategy, brand deals and growth for some of the country's biggest creators.",
    image: peller,
    alt: "Peller",
  },
  {
    tag: "Brands",
    title: "LG and PUBG Mobile",
    line: "Creator-led campaigns for two global brands in Nigeria.",
    image: lg,
    alt: "LG logo",
  },
  {
    tag: "Creators",
    title: "Regina Daniels, Mummy Wa, Miss Techy, Gilmore and Folagbde Banks",
    line: "Creator partnerships and campaigns.",
    image: regina,
    alt: "Regina Daniels",
  },
];
