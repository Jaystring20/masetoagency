// Link-in-bio pages. /masetoagency is for the @masetoagency bio (artists first);
// /mrmaseto is for the @mrmaseto bio (brands first). Empty href entries stay hidden.
export type LinkPageConfig = {
  path: "/masetoagency" | "/mrmaseto";
  title: string;
  description: string;
  name: string;
  bio: string;
  whatsappIntro: string;
  links: { label: string; note: string; href: string; external?: boolean }[];
  secondary: { label: string; href: string };
  instagram: { handle: string; url: string };
};

const whatsappHref = "whatsapp";

export const artistLinkPage: LinkPageConfig = {
  path: "/masetoagency",
  title: "Maseto | Links",
  description:
    "Maseto Agency for artists: rollouts, creative direction and influencer campaigns. Talk to us on WhatsApp.",
  name: "Maseto.",
  bio: "Founder, Maseto Agency · Lagos",
  whatsappIntro: "Hi Maseto, I'm an artist and I'd like to talk about my music.",
  links: [
    { label: "Talk to us on WhatsApp", note: "Replies within 24 hours", href: whatsappHref },
    {
      label: "For artists",
      note: "Rollouts, creative direction and influencer campaigns",
      href: "/artists",
    },
    { label: "Our work", note: "Artists, creators and brands we've helped", href: "/portfolio" },
    { label: "Maseto Agency website", note: "Full site", href: "/" },
  ],
  secondary: { label: "Are you a brand?", href: "/brands" },
  instagram: { handle: "@masetoagency", url: "https://instagram.com/masetoagency" },
};

export const brandLinkPage: LinkPageConfig = {
  path: "/mrmaseto",
  title: "Maseto | Links",
  description:
    "Maseto for brands: influencer consulting, booking and creative strategy. Talk to us on WhatsApp.",
  name: "Maseto.",
  bio: "Founder, Maseto Agency · Lagos",
  whatsappIntro: "Hi Maseto, I'm enquiring about Brand Services for my business.",
  links: [
    { label: "Tell me your goal on WhatsApp", note: "Replies within 24 hours", href: whatsappHref },
    {
      label: "For brands",
      note: "Influencer consulting, booking and creative strategy",
      href: "/brands",
    },
    { label: "Our work", note: "Creators and brands I've worked with", href: "/portfolio" },
    { label: "Maseto Agency website", note: "Full site", href: "/" },
  ],
  secondary: { label: "Are you an artist?", href: "/artists" },
  instagram: { handle: "@mrmaseto", url: "https://instagram.com/mrmaseto" },
};
