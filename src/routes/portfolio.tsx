import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { shareImageMeta } from "@/lib/share-preview";
import { SITE_URL } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/talent-whatsapp";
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
      <SiteHeader bookHref="#contact" bookLabel="Enquire" />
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
          <ul className="page-width grid gap-x-10 gap-y-14 py-16 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioCards.map((card) => (
              <li key={card.title} className="group">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
                />
                <p className="label-mono mt-5 text-muted-foreground">{card.tag}</p>
                <h2 className="mt-2 text-xl font-medium">{card.title}</h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">{card.line}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-border">
          <div className="page-width flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
            <h2 className="section-heading">{c.closing}</h2>
            <Button asChild size="lg" className="h-12 rounded-none px-5 shadow-none">
              <a href={buildWhatsAppUrl(c.whatsappIntro)} target="_blank" rel="noopener noreferrer">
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
