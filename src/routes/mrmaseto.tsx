import { createFileRoute } from "@tanstack/react-router";
import { LinkPage } from "@/components/link-page";
import { brandLinkPage } from "@/content/link-pages";
import { shareImageMeta } from "@/lib/share-preview";
import { SITE_URL } from "@/lib/site";

const URL_SELF = `${SITE_URL}/mrmaseto`;

export const Route = createFileRoute("/mrmaseto")({
  head: () => ({
    meta: [
      { title: brandLinkPage.title },
      { name: "description", content: brandLinkPage.description },
      { property: "og:title", content: brandLinkPage.title },
      { property: "og:description", content: brandLinkPage.description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: URL_SELF },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta,
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
  }),
  component: () => <LinkPage config={brandLinkPage} />,
});
