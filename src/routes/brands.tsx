import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { shareImageMeta } from "@/lib/share-preview";
import { SITE_URL } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { brandsCopy as c } from "@/content/brands";
import { buildWhatsAppUrl } from "@/lib/talent-whatsapp";

const URL_SELF = `${SITE_URL}/brands`;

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
      ...shareImageMeta,
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
  }),
  component: BrandsPage,
});

function Cta() {
  return (
    <div>
      <Button asChild size="lg" className="h-12 rounded-none px-5 shadow-none">
        <a href="#enquire">
          {c.cta} <ArrowUpRight />
        </a>
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">{c.reassure}</p>
    </div>
  );
}

function BrandForm() {
  const [sent, setSent] = useState(false);
  const field =
    "w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring";
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    window.open(
      buildWhatsAppUrl(c.whatsappIntro, [
        ["Name", d.get("name")],
        ["Business", d.get("business")],
        ["Links", d.get("links")],
        ["What we need", d.get("need")],
      ]),
      "_blank",
      "noopener",
    );
    setSent(true);
  };
  if (sent)
    return (
      <p className="text-sm text-muted-foreground">
        WhatsApp opened with your details. Press send and we'll reply within 24 hours.
      </p>
    );
  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-6">
      <div className="grid gap-2">
        <label htmlFor="b-name" className="text-xs font-semibold">
          Your name
        </label>
        <input id="b-name" name="name" required maxLength={100} className={field} />
      </div>
      <div className="grid gap-2">
        <label htmlFor="b-business" className="text-xs font-semibold">
          Business or brand
        </label>
        <input id="b-business" name="business" required maxLength={100} className={field} />
      </div>
      <div className="grid gap-2">
        <label htmlFor="b-links" className="text-xs font-semibold">
          Website or Instagram (optional)
        </label>
        <input id="b-links" name="links" maxLength={300} className={field} />
      </div>
      <div className="grid gap-2">
        <label htmlFor="b-need" className="text-xs font-semibold">
          What do you need help with?
        </label>
        <textarea
          id="b-need"
          name="need"
          required
          rows={4}
          maxLength={1000}
          className={field}
          placeholder="A launch, influencer campaign, branding..."
        />
      </div>
      <Button type="submit" className="h-12 w-full rounded-none shadow-none">
        Continue on WhatsApp <ArrowUpRight />
      </Button>
    </form>
  );
}

function BrandsPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader bookHref="#enquire" bookLabel="Enquire" />
      <main>
        <section className="page-width py-16 md:py-24">
          <p className="label-mono text-muted-foreground">{c.eyebrow}</p>
          <h1 className="display mt-5 max-w-4xl text-5xl leading-[0.95] sm:text-7xl">
            {c.headline}
          </h1>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
            {c.intro}
          </p>
          <div className="mt-10">
            <Cta />
          </div>
        </section>
        <section className="border-t border-border">
          <div className="page-width grid gap-x-16 gap-y-10 py-16 sm:grid-cols-2">
            {c.services.map(([h, p]) => (
              <div key={h} className="border-t border-border pt-6">
                <h2 className="text-xl font-medium">{h}</h2>
                <p className="mt-3 max-w-[48ch] leading-relaxed text-muted-foreground">{p}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="border-t border-border">
          <div className="page-width py-16">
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
        <section id="enquire" className="scroll-mt-4 border-t border-border">
          <div className="page-width py-16">
            <h2 className="section-heading">{c.closing}</h2>
            <p className="mt-6 max-w-[52ch] text-muted-foreground">{c.reassure}</p>
            <div className="mt-10">
              <BrandForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="page-width flex justify-between py-8 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Back to Maseto Agency
          </Link>
          <Link to="/links" className="hover:text-foreground">
            All links
          </Link>
        </div>
      </footer>
    </div>
  );
}
