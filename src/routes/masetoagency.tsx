import { createFileRoute } from "@tanstack/react-router";
import { LinkPage } from "@/components/link-page";
import { artistLinkPage } from "@/content/link-pages";
import { shareImageMeta } from "@/lib/share-preview";
import { SITE_URL } from "@/lib/site";

const URL_SELF = `${SITE_URL}/masetoagency`;

export const Route = createFileRoute("/masetoagency")({
  head: () => ({
    meta: [
      { title: artistLinkPage.title },
      { name: "description", content: artistLinkPage.description },
      { property: "og:title", content: artistLinkPage.title },
      { property: "og:description", content: artistLinkPage.description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: URL_SELF },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta,
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
  }),
  component: () => <LinkPage config={artistLinkPage} />,
});
