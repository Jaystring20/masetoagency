import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { shareImageMeta } from "@/lib/share-preview";
import { SITE_URL } from "@/lib/site";
import { Slideshow } from "@/components/slideshow";
import { portfolioCards, portfolioCopy as c } from "@/content/portfolio";

const URL_SELF = `${SITE_URL}/portfolio`;

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { property: "og:title", content: c.title },
      { property: "og:description", content: c.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL_SELF },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta,
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader bookHref="/#contact" />
      <main id="main">
        <section className="page-width py-16 md:py-24">
          <p className="label-mono text-muted-foreground">{c.eyebrow}</p>
          <h1 className="display mt-5 max-w-4xl text-5xl leading-[0.95] sm:text-7xl">
            {c.headline}
          </h1>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
            {c.intro}
          </p>
        </section>

        <section className="border-t border-border">
          <ul className="page-width grid py-16 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
            {portfolioCards.map((card) => (
              <li
                key={card.title}
                className="border-t border-border py-10 first:border-t-0 sm:[&:nth-child(2)]:border-t-0 lg:border-t-0"
              >
                <Slideshow slides={card.slides} label={card.title} />
                <p className="label-mono mt-6 inline-block bg-foreground px-2.5 py-1 font-semibold text-background">
                  {card.tag}
                </p>
                <h2 className="display mt-4 text-3xl leading-[1.05] sm:text-4xl lg:text-3xl">
                  {card.title}
                </h2>
                <p className="mt-3 max-w-[48ch] leading-relaxed text-muted-foreground">
                  {card.line}
                </p>
                {card.detail && (
                  <p className="mt-3 text-sm">
                    <span className="font-semibold">{card.detail.label}:</span>{" "}
                    <span className="text-muted-foreground">{card.detail.value}</span>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-border">
          <div className="page-width flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
            <h2 className="section-heading">{c.closing}</h2>
            <Button asChild size="lg" className="h-12 rounded-none px-5 shadow-none">
              <a href={c.ctaHref}>
                {c.cta} <ArrowUpRight />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="page-width flex justify-between py-8 text-xs text-muted-foreground">
          <Link to="/" className="inline-block py-2 hover:text-foreground">
            Back to Maseto Agency
          </Link>
          <Link to="/masetoagency" className="inline-block py-2 hover:text-foreground">
            All links
          </Link>
        </div>
      </footer>
    </div>
  );
}
