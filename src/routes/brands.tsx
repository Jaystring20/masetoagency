import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { shareImageMeta } from "@/lib/share-preview";
import { SITE_URL } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { brandsCopy as c } from "@/content/brands";
import { buildWhatsAppUrl } from "@/lib/talent-whatsapp";
import { checkRequired } from "@/lib/form";
import tobyPhoto from "@/assets/maseto-wood.webp";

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
  const [error, setError] = useState<string | null>(null);
  const field =
    "w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring";
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "").trim();
    const business = String(d.get("business") ?? "").trim();
    const goal = String(d.get("need") ?? "").trim();
    if (!checkRequired(e.currentTarget, ["name", "business", "need"])) {
      setError("Please fill in your name, your brand and what you want to happen.");
      return;
    }
    setError(null);
    window.open(
      buildWhatsAppUrl(c.whatsappIntro, [
        ["Name", name],
        ["Business", business],
        ["Links", d.get("links")],
        ["Campaign date", d.get("date")],
        ["Budget", d.get("budget")],
        ["What we need", goal],
      ]),
      "_blank",
      "noopener",
    );
    setSent(true);
  };
  if (sent)
    return (
      <p className="text-sm text-muted-foreground">
        Your message is ready in WhatsApp. Press send and we'll reply within 24 hours.
      </p>
    );
  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="grid gap-2">
        <label htmlFor="b-name" className="text-xs font-semibold">
          Your name
        </label>
        <input
          id="b-name"
          name="name"
          autoComplete="name"
          maxLength={100}
          className={field}
          aria-describedby="enquire-error"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="b-business" className="text-xs font-semibold">
          Business or brand
        </label>
        <input
          id="b-business"
          name="business"
          autoComplete="organization"
          maxLength={100}
          className={field}
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="b-links" className="text-xs font-semibold">
          Website or Instagram <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input id="b-links" name="links" maxLength={300} className={field} />
      </div>
      <div className="grid gap-2">
        <label htmlFor="b-date" className="text-xs font-semibold">
          When is the campaign?{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          id="b-date"
          name="date"
          maxLength={100}
          className={field}
          placeholder="For example, December 2026"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="b-budget" className="text-xs font-semibold">
          Your budget <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          id="b-budget"
          name="budget"
          maxLength={100}
          className={field}
          placeholder="A range is fine"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="b-need" className="text-xs font-semibold">
          What do you want to happen?
        </label>
        <textarea
          id="b-need"
          name="need"
          rows={4}
          maxLength={1000}
          className={field}
          placeholder="A launch, more sales, more people knowing your name..."
        />
      </div>
      {error && (
        <p id="enquire-error" role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" className="h-12 w-full rounded-none shadow-none">
        Continue on WhatsApp <ArrowUpRight />
      </Button>
    </form>
  );
}

function BrandsPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader bookHref="#enquire" bookLabel="Enquire" bookShort="Enquire" />
      <main id="main">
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

        <section className="border-t border-border bg-surface">
          <div className="page-width py-16 md:py-20">
            <h2 className="display max-w-3xl text-3xl leading-[1.05] sm:text-5xl">
              {c.problemsIntro}
            </h2>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {c.problems.map((p) => (
                <li
                  key={p}
                  className="border border-border bg-raised p-5 text-base leading-relaxed sm:p-6"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="page-width py-16">
            <p className="label-mono text-muted-foreground">{c.servicesTitle}</p>
            <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
              {c.services.map(([h, p]) => (
                <div key={h} className="border-t border-border pt-6">
                  <h2 className="text-xl font-medium">{h}</h2>
                  <p className="mt-3 max-w-[48ch] leading-relaxed text-muted-foreground">{p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-surface">
          <div className="page-width grid items-center gap-12 py-16 md:grid-cols-2 md:gap-20">
            <img
              src={tobyPhoto}
              alt="Toby, founder of Maseto Agency"
              loading="lazy"
              className="photo aspect-[4/5] w-full object-cover object-[50%_35%]"
            />
            <div>
              <h2 className="section-heading">{c.toby.heading}</h2>
              <p className="mt-6 max-w-[52ch] leading-relaxed text-muted-foreground">
                {c.toby.body}
              </p>
              <a
                href={c.toby.instagram}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 font-medium"
              >
                {c.toby.follow} <ArrowUpRight className="size-4" />
              </a>
            </div>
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

        <section className="border-t border-border bg-surface">
          <div className="page-width py-16">
            <p className="display max-w-3xl text-4xl leading-[1.05] sm:text-5xl">
              {c.result.title}
            </p>
            <p className="mt-4 max-w-[52ch] text-lg text-muted-foreground">{c.result.body}</p>
          </div>
        </section>

        <section id="enquire" className="scroll-mt-20 border-t border-border">
          <div className="page-width grid gap-14 py-16 md:grid-cols-2 md:py-20">
            <div>
              <h2 className="section-heading">{c.closing}</h2>
              <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">{c.reassure}</p>
            </div>
            <BrandForm />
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
