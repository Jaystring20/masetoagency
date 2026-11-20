// Public, bundled homepage capture, shared by all content pages and hosts.
import { SITE_URL } from "./site";

export const SHARE_IMAGE = `${SITE_URL}/maseto-homepage-preview.jpg`;

export const shareImageMeta = [
  { property: "og:image", content: SHARE_IMAGE },
  { name: "twitter:image", content: SHARE_IMAGE },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  {
    property: "og:image:alt",
    content: "Maseto. We get people talking about you. — the Maseto Agency homepage.",
  },
];
