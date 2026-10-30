import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import mark from "@/assets/maseto-logo.svg";
import { brandsCopy as c } from "@/content/brands";
import { buildWhatsAppUrl } from "@/lib/talent-whatsapp";

const URL_SELF = "https://masetoagency.lovable.app/brands";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { property: "og:title", content: c.headline },
      { property: "og:description", content: c.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL_SELF },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
  }),
  component: BrandsPage,
});

function Cta() {
  return (
    <div>
      <Button asChild size="lg" className="h-12 rounded-none px-5 shadow-none">
        <a href={buildWhatsAppUrl(c.whatsappIntro)} target="_blank" rel="noreferrer">{c.cta} <ArrowUpRight /></a>
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">{c.reassure}</p>
    </div>
  );
}

function BrandsPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="page-width flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" aria-label="Maseto Agency home">
            <img src={mark} alt="" className="h-8 w-8 object-contain" />
            <span className="display whitespace-nowrap text-xl">MASETO AGENCY</span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Back</Link>
        </div>
      </header>
      <main>
        <section className="page-width py-20 md:py-32">
          <p className="label-mono text-muted-foreground">{c.eyebrow}</p>
          <h1 className="display mt-5 max-w-4xl text-5xl leading-[0.95] sm:text-7xl">{c.headline}</h1>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">{c.intro}</p>
          <div className="mt-10"><Cta /></div>
        </section>
        <section className="border-t border-border">
          <div className="page-width grid gap-x-16 gap-y-10 py-20 sm:grid-cols-2">
            {c.services.map(([h, p]) => (
              <div key={h} className="border-t border-border pt-6">
                <h2 className="text-xl font-medium">{h}</h2>
                <p className="mt-3 max-w-[48ch] leading-relaxed text-muted-foreground">{p}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="border-t border-border">
          <div className="page-width py-20">
            <h2 className="section-heading">{c.stepsTitle}</h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {c.steps.map(([h, p], i) => (
                <li key={h} className="border-t border-border pt-6">
                  <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold">{h}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="border-t border-border">
          <div className="page-width py-20">
            <h2 className="section-heading">{c.closing}</h2>
            <div className="mt-8"><Cta /></div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="page-width flex justify-between py-8 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Back to Maseto Agency</Link>
          <Link to="/links" className="hover:text-foreground">All links</Link>
        </div>
      </footer>
    </div>
  );
}
