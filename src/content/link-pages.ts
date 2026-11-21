// Link-in-bio pages. /masetoagency is for the @masetoagency bio (artists first);
// /mrmaseto is for the @mrmaseto bio (brands first). They are separate identities:
// the agency (aperture mark) and Toby himself (his photo). The first link is highlighted.
import tobyAvatar from "@/assets/toby-avatar.webp";

export type LinkPageConfig = {
  title: string;
  description: string;
  handle: string;
  /** Who this page is: the agency or Toby. */
  name: string;
  bio: string;
  avatar: { src: string; alt: string; kind: "logo" | "photo" };
  hint: string;
  links: { label: string; note: string; href: string }[];
  instagram: { handle: string; url: string };
};

export const artistLinkPage: LinkPageConfig = {
  title: "Maseto Agency | Links",
  description:
    "Maseto Agency for artists: the 30-Day Rollout and Artist Brand Management. Book a free call.",
  handle: "masetoagency",
  name: "Maseto Agency",
  bio: "360 creative agency · Lagos",
  avatar: { src: "/icons/icon-192.png", alt: "Maseto Agency logo", kind: "logo" },
  hint: "Got a good song nobody's hearing?",
  links: [
    { label: "Book a free call", note: "For artists with a song ready", href: "/artists#apply" },
    {
      label: "The 30-Day Rollout",
      note: "Get your song in front of the right fans, creators and press",
      href: "/artists",
    },
    {
      label: "Artist Brand Management",
      note: "Keep people talking between releases",
      href: "/artists",
    },
    { label: "Our work", note: "Artists, creators and brands we've helped", href: "/portfolio" },
    { label: "Website", note: "Maseto Agency", href: "/" },
    {
      label: "Are you a brand?",
      note: "Influencer consulting, booking and creative strategy",
      href: "/brands",
    },
  ],
  instagram: { handle: "@masetoagency", url: "https://instagram.com/masetoagency" },
};

export const brandLinkPage: LinkPageConfig = {
  title: "Mr Maseto | Links",
  description:
    "Toby (Mr Maseto): influencer consulting, booking and creative strategy for brands. Tell me your goal on WhatsApp.",
  handle: "mrmaseto",
  name: "Toby",
  bio: "Brand strategist & talent manager",
  avatar: { src: tobyAvatar, alt: "Toby, Mr Maseto", kind: "photo" },
  hint: "Influencer consulting, booking and creative strategy for brands",
  links: [
    { label: "Work with me", note: "Tell me your goal on WhatsApp", href: "/brands#enquire" },
    {
      label: "Influencer consulting",
      note: "Who to work with, what to pay, how to brief them",
      href: "/brands",
    },
    {
      label: "Influencer booking",
      note: "We book the creators and manage everything",
      href: "/brands",
    },
    {
      label: "Creative strategy",
      note: "A campaign idea people actually want to share",
      href: "/brands",
    },
    { label: "My work", note: "Creators and brands I've worked with", href: "/portfolio" },
    { label: "Are you an artist?", note: "Maseto Agency's 30-Day Rollout", href: "/artists" },
  ],
  instagram: { handle: "@mrmaseto", url: "https://instagram.com/mrmaseto" },
};
