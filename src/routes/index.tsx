import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/talent-whatsapp";
import { checkRequired } from "@/lib/form";
import { SiteHeader } from "@/components/site-header";
import { workedWith } from "@/content/worked-with";
import { shareImageMeta } from "@/lib/share-preview";
import fullPhoto from "@/assets/maseto-full.webp";
import woodPhoto from "@/assets/maseto-wood.webp";

// Edit the homepage wording here.
const HEADLINE = "We get people talking about you.";
const HERO_LINE =
  "We help artists get their songs heard, and help brands get the right creators talking about them.";
const CTA = "Book a free call";

const offers = [
  {
    label: "For artists",
    title: "The 30-Day Rollout",
    body: "We put your song in front of the right fans, creators and press, then keep people talking with Artist Brand Management.",
    cta: "See the artist offer",
    to: "/artists",
  },
  {
    label: "For brands",
    title: "Influencer consulting and booking",
    body: "We match your brand with creators whose audiences actually buy, then book them and show you what it achieved.",
    cta: "See the brand offer",
    to: "/brands",
  },
] as const;

const ABOUT = [
  "I've worked with some of Nigeria's biggest creators on campaigns, projects and events. As a writer, talent manager, COO and CAO at CityPlug, I worked with Peller, Jarvis, Jo Blaq and other amazing talents.",
  "Now I run Maseto Agency, a 360 creative agency: rollouts, content, creators, PR and brand management under one roof, for artists and for brands.",
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Maseto Agency | ${HEADLINE}` },
      {
        name: "description",
        content:
          "Maseto Agency in Lagos: song rollouts for artists, and influencer consulting and booking for brands.",
      },
      { property: "og:title", content: `Maseto Agency | ${HEADLINE}` },
      { property: "og:description", content: HERO_LINE },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta,
    ],
  }),
  component: Index,
});

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".in-view");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target)),
        ),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useReveal();
  return (
    <div className="min-h-screen">
      <SiteHeader bookHref="#contact" bookLabel={CTA} />
      <main id="main">
        <Hero />
        <TwoWays />
        <About />
        <WorkedWith />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-10 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="display text-lg text-foreground">Maseto Agency</span>
          <Link className="inline-block py-2 hover:text-foreground" to="/masetoagency">
            All links
          </Link>
          <span className="flex gap-5">
            <a
              className="inline-block py-2 hover:text-foreground"
              href="https://instagram.com/masetoagency"
              target="_blank"
              rel="noreferrer"
            >
              Instagram @masetoagency
            </a>
            <a
              className="inline-block py-2 hover:text-foreground"
              href="https://instagram.com/mrmaseto"
              target="_blank"
              rel="noreferrer"
            >
              Instagram @mrmaseto
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-stage relative isolate">
      <div className="page-width hero-content grid h-full items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h1 className="hero-statement reveal max-w-4xl text-6xl font-extrabold leading-[0.98] tracking-tight sm:text-8xl">
            {HEADLINE}
          </h1>
          <p className="hero-description reveal mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            {HERO_LINE}
          </p>
          <div className="hero-actions reveal mt-8 flex flex-wrap items-center gap-6">
            <Button asChild size="lg" className="h-12 rounded-none px-5 shadow-none">
              <a href="#contact">
                {CTA} <ArrowUpRight />
              </a>
            </Button>
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 text-sm underline decoration-border underline-offset-8 hover:decoration-foreground"
            >
              See our work <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        {/* Shown from md up; phones get a 1x1 placeholder so the photo isn't downloaded. */}
        <picture className="hidden md:block">
          <source media="(min-width: 768px)" srcSet={fullPhoto} />
          <img
            src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
            alt="Toby, founder of Maseto Agency, with arms crossed"
            width={960}
            height={1772}
            fetchPriority="high"
            decoding="async"
            className="photo reveal aspect-[4/5] w-full object-cover object-top"
          />
        </picture>
      </div>
    </section>
  );
}

function TwoWays() {
  return (
    <section id="what" className="scroll-mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-16">
        <h2 className="section-heading">Two ways we help</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6">
          {offers.map((o) => (
            <div
              key={o.label}
              className="in-view flex flex-col border border-border bg-raised p-6 sm:p-8"
            >
              <p className="label-mono text-muted-foreground">{o.label}</p>
              <h3 className="mt-4 text-2xl font-medium">{o.title}</h3>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-muted-foreground">{o.body}</p>
              <Link to={o.to} className="mt-auto inline-flex items-center gap-2 pt-6 font-medium">
                {o.cta} <ArrowRight className="size-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-20 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-20">
        <div className="in-view">
          <img
            src={woodPhoto}
            alt="Toby leaning against a wooden wall"
            loading="lazy"
            className="photo aspect-[4/5] w-full object-cover object-[50%_35%]"
          />
        </div>
        <div className="in-view">
          <p className="label-mono text-muted-foreground">Who I am</p>
          <h2 className="section-heading mt-4">Hi, I'm Toby.</h2>
          <div className="mt-8 max-w-[52ch] space-y-5 text-lg leading-relaxed text-muted-foreground">
            {ABOUT.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
            <Link to="/portfolio" className="inline-flex items-center gap-2 font-medium">
              See our work <ArrowRight className="size-4" />
            </Link>
            <a
              href="https://instagram.com/mrmaseto"
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline decoration-primary underline-offset-8"
            >
              Follow @mrmaseto
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkedWith() {
  return (
    <section id="worked-with" className="scroll-mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pb-10 sm:pt-16">
        <h2 className="section-heading max-w-3xl">People I've worked with</h2>
        <div className="mt-10 border-l border-t border-border">
          {/* Portraits: 8 tiles, so full rows at 2 and 4 columns. */}
          <ul className="grid grid-cols-2 md:grid-cols-4">
            {workedWith
              .filter((entry) => entry.kind !== "brand")
              .map((entry) => (
                <li
                  key={entry.name}
                  className="worked-tile worked-tile--photo in-view relative border-b border-r border-border bg-background"
                >
                  {entry.image && (
                    <img
                      src={entry.image}
                      alt={entry.name}
                      loading="lazy"
                      className="worked-photo aspect-square w-full object-cover object-top"
                    />
                  )}
                  <span className="worked-name" aria-hidden="true">
                    {entry.name}
                  </span>
                </li>
              ))}
          </ul>
          {/* Brand logos: their own strip, three across at every width. */}
          <ul className="grid grid-cols-3">
            {workedWith
              .filter((entry) => entry.kind === "brand")
              .map((entry) => (
                <li
                  key={entry.name}
                  className="worked-tile worked-tile--brand in-view relative border-b border-r border-border bg-foreground"
                >
                  {entry.image && (
                    <img
                      src={entry.image}
                      alt={entry.name}
                      loading="lazy"
                      className="worked-photo aspect-[3/2] w-full object-contain p-5 sm:aspect-[2/1] sm:p-10"
                    />
                  )}
                  <span className="worked-name" aria-hidden="true">
                    {entry.name}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = (k: string) => String(d.get(k) ?? "").trim();
    if (!checkRequired(e.currentTarget, ["name", "type", "need"])) {
      setError("Please fill in your name, who you are and what you need help with.");
      return;
    }
    setError(null);
    const url = buildWhatsAppUrl("Hi Maseto, I'd like to book a free call.", [
      ["Name", text("name")],
      ["I am", text("type")],
      ["Link", text("links")],
      ["Release or campaign date", text("date")],
      ["Budget", text("budget")],
      ["What I need", text("need")],
    ]);
    setSentUrl(url);
    window.open(url, "_blank", "noopener");
  };
  const field =
    "w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-16 md:grid-cols-2">
        <div className="in-view">
          <h2 className="section-heading">{CTA}.</h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            Tell us what you're working on. We'll reply on WhatsApp within 24 hours.
          </p>
          <dl className="mt-8 space-y-2 text-sm">
            <div className="flex gap-3">
              <dt className="font-semibold">WhatsApp</dt>
              <dd className="text-muted-foreground">+234 708 983 0213</dd>
            </div>
            <div className="flex gap-3">
              <dt className="font-semibold">Email</dt>
              <dd className="text-muted-foreground">oatahmathew@gmail.com</dd>
            </div>
          </dl>
        </div>
        {sentUrl ? (
          <div className="border border-border p-10 md:self-start">
            <p className="display text-4xl">Your message is ready.</p>
            <a
              href={sentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-medium"
            >
              Open WhatsApp to send it <ArrowUpRight className="size-4" />
            </a>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="in-view space-y-6 md:self-start" noValidate>
            <div className="grid gap-2">
              <label htmlFor="name" className="text-xs font-semibold">
                Your name or brand
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                maxLength={100}
                className={field}
                aria-describedby="contact-error"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="type" className="text-xs font-semibold">
                I am
              </label>
              <select id="type" name="type" defaultValue="" className={field}>
                <option value="" disabled>
                  Choose one
                </option>
                <option>An artist</option>
                <option>A brand or business</option>
              </select>
            </div>
            <div className="grid gap-2">
              <label htmlFor="links" className="text-xs font-semibold">
                Link to your music or page{" "}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <input id="links" name="links" maxLength={300} className={field} />
            </div>
            <div className="grid gap-2">
              <label htmlFor="date" className="text-xs font-semibold">
                When is your release or campaign?{" "}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <input id="date" name="date" maxLength={100} className={field} />
            </div>
            <div className="grid gap-2">
              <label htmlFor="budget" className="text-xs font-semibold">
                Your budget <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <input
                id="budget"
                name="budget"
                maxLength={100}
                className={field}
                placeholder="A range is fine"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="need" className="text-xs font-semibold">
                What do you need help with?
              </label>
              <textarea id="need" name="need" maxLength={1000} rows={4} className={field} />
            </div>
            {error && (
              <p id="contact-error" role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" className="h-12 w-full rounded-none shadow-none">
              Book my free call <ArrowUpRight />
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
