import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { shareImageMeta } from "@/lib/share-preview";
import { SITE_URL } from "@/lib/site";
import { buildTalentWhatsAppUrl, talentSchema, talentTypes } from "@/lib/talent-whatsapp";
import { talentTracker } from "@/lib/talent-analytics";
import { checkRequired } from "@/lib/form";
import { TalentAnalyticsConsent } from "@/components/talent-analytics-consent";
import { Slideshow } from "@/components/slideshow";
import type { PortfolioSlide } from "@/content/portfolio";
import joBlaq from "@/assets/worked-jo-blaq.webp";
import peller from "@/assets/worked-peller.webp";
import jarvis from "@/assets/worked-jarvis.webp";

// Hero proof: talent Toby has worked with (already public on the homepage).
const heroSlides: PortfolioSlide[] = [
  { src: joBlaq, name: "Jo Blaq", kind: "photo" },
  { src: peller, name: "Peller", kind: "photo" },
  { src: jarvis, name: "Jarvis", kind: "photo" },
];

// Edit the Artists page wording here.
const HEADLINE = "Got a good song nobody's hearing?";
const INTRO = "In 30 days, we put it in front of the right fans, creators and press.";
const REASSURE = "We reply on WhatsApp within 24 hours.";
// The plan session price, credited against a package. Offer prices stay hidden until confirmed.
const SESSION_PRICE = "₦30,000";
const CTA = "Book a free call";
const URL_SELF = `${SITE_URL}/artists`;
const TITLE = `${HEADLINE} | Maseto Agency`;
const DESC =
  "The 30-Day Rollout and Artist Brand Management by Maseto Agency: your song in front of the right fans, creators and press. Book a free call on WhatsApp.";

const EMPATHY = "We know how it hurts to put everything into a song and hear silence.";
const problems = [
  "You drop on Friday. By Monday, it's gone.",
  "You paid an influencer. Nothing changed.",
  "Blogs posted you. Nobody talked about it.",
];

const steps: { title: string; body: string; note?: string }[] = [
  {
    title: "Book a free call",
    body: "20 minutes. Send your song and release date, and we'll tell you honestly what it needs.",
  },
  {
    title: "Get your plan",
    body: "A 60–90 minute session, online or in Lagos. You leave with a written 30-day plan you keep.",
    note: "taken off any package you sign within 14 days.",
  },
  { title: "We roll it out", body: "Run the plan yourself, or let us run it with you." },
];

const offers = [
  {
    label: "Start here",
    title: "30-Day Rollout",
    body: "Thirty days around your release. We handle the content, creators, ads and press, plus clubs, campuses and radio.",
    gets: [
      "A clear plan, so you stop guessing",
      "Your song in front of creators your fans already watch",
      "Your story on blogs, radio and TV",
      "Every naira of your budget doing a job",
      "Time to focus on the music",
    ],
    closing: "Your next release won't drop into silence.",
  },
  {
    label: "Monthly",
    title: "Artist Brand Management",
    body: "We keep people talking about you between releases.",
    gets: [
      "One look, one voice, one story everywhere",
      "Every release grows your name",
      "You're ready when brands, shows and press call",
      "A monthly plan and check-in",
    ],
    closing: "Every release starts where the last one ended.",
  },
];

const PROMISE =
  "We don't promise streams or chart positions. We promise the plan, the people and the work, on time.";
const RESULT = "Become the artist people are talking about.";

export const Route = createFileRoute("/artists")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: HEADLINE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL_SELF },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta,
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
  }),
  component: TalentPage,
});

function Cta() {
  return (
    <Button asChild size="lg" className="h-12 rounded-none px-6 shadow-none">
      <a href="#apply">
        {CTA} <ArrowUpRight />
      </a>
    </Button>
  );
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

function TalentPage() {
  const isDesktop = useIsDesktop();
  useEffect(() => {
    talentTracker.setSource(new URLSearchParams(window.location.search).get("from"));
  }, []);
  return (
    <div className="min-h-screen">
      <SiteHeader bookHref="#apply" bookLabel={CTA} />
      <TalentAnalyticsConsent />
      <main id="main">
        <section
          id="top"
          className="page-width grid items-center gap-12 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24"
        >
          <div>
            <p className="label-mono text-muted-foreground">For artists</p>
            <h1 className="display mt-5 max-w-4xl text-5xl leading-[0.95] sm:text-7xl">
              {HEADLINE}
            </h1>
            <p className="mt-8 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
              {INTRO}
            </p>
            <div className="mt-10">
              <Cta />
              <p className="mt-3 text-xs text-muted-foreground">{REASSURE}</p>
            </div>
          </div>
          {/* Desktop only: the slideshow mounts once the screen is wide enough, so phones
              never download it. The frame is reserved first, so nothing shifts. */}
          <figure className="hidden md:block">
            <div className="aspect-[4/5] border border-border bg-card">
              {isDesktop && (
                <Slideshow
                  slides={heroSlides}
                  label="Talent we've worked with"
                  aspect="aspect-[4/5] -m-px"
                />
              )}
            </div>
            <figcaption className="label-mono mt-3 text-muted-foreground">
              Talent we've worked with
            </figcaption>
          </figure>
        </section>

        <section className="border-t border-border">
          <div className="page-width grid gap-12 py-16 md:grid-cols-[1fr_1.2fr] md:gap-20">
            <p className="text-lg leading-relaxed">{EMPATHY}</p>
            <ul className="space-y-5">
              {problems.map((p) => (
                <li key={p} className="border-t border-border pt-5 text-lg">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="page-width py-16 md:py-20">
            <h2 className="section-heading">Three steps.</h2>
            <ol className="mt-12 grid gap-10 sm:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-border pt-6">
                  <p className="display text-4xl">0{i + 1}</p>
                  <h3 className="mt-3 text-lg font-medium">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
                  {s.note && (
                    <p className="mt-3 text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">{SESSION_PRICE}</span>,{" "}
                      {s.note}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="page-width grid gap-6 py-16 md:grid-cols-2 md:gap-8 md:py-20">
            {offers.map((o) => (
              <article
                key={o.title}
                className="flex flex-col border border-foreground/25 p-6 sm:p-8"
              >
                <p className="label-mono self-start bg-foreground px-2.5 py-1 font-semibold text-background">
                  {o.label}
                </p>
                <h2 className="display mt-5 text-3xl leading-[1.05] sm:text-4xl">{o.title}</h2>
                <p className="mt-4 max-w-[48ch] leading-relaxed text-muted-foreground">{o.body}</p>
                <h3 className="mt-7 font-semibold">What you get</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-muted-foreground">
                  {o.gets.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
                <p className="mt-6 font-semibold">{o.closing}</p>
                <a
                  href="#apply"
                  className="mt-auto inline-flex items-center gap-2 self-start pt-8 text-sm font-medium underline decoration-border underline-offset-8 hover:decoration-foreground"
                >
                  {CTA} <ArrowUpRight className="size-4" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-border">
          <div className="page-width py-16">
            <p className="max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{PROMISE}</p>
            <p className="display mt-10 max-w-3xl text-4xl leading-[1.05] sm:text-5xl">{RESULT}</p>
            <div className="mt-8">
              <Cta />
            </div>
          </div>
        </section>

        <ApplyForm />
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

function ApplyForm() {
  const [error, setError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const field =
    "w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring";
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const ok = checkRequired(e.currentTarget, ["name", "type", "need"]);
    const parsed = talentSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!ok || !parsed.success) {
      setError("Please fill in your name, what you do and what you need help with.");
      return;
    }
    setError(null);
    talentTracker.track("talent_booking_submitted");
    talentTracker.track("talent_whatsapp_continue");
    const url = buildTalentWhatsAppUrl(parsed.data);
    setSentUrl(url);
    window.open(url, "_blank", "noopener");
  };
  return (
    <section id="apply" className="scroll-mt-20 border-t border-border">
      <div className="page-width grid gap-14 py-16 md:grid-cols-2 md:py-20">
        <div>
          <h2 className="section-heading">{CTA}.</h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            Fill this in and WhatsApp opens with your details ready to send.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">{REASSURE}</p>
        </div>
        {sentUrl ? (
          <div className="border border-border p-8 md:self-start">
            <p className="display text-3xl">Your message is ready.</p>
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
          <form onSubmit={onSubmit} className="space-y-6" noValidate>
            <div className="grid gap-2">
              <label htmlFor="t-name" className="text-xs font-semibold">
                Name or stage name
              </label>
              <input
                id="t-name"
                name="name"
                autoComplete="name"
                maxLength={100}
                className={field}
                aria-describedby="apply-error"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="t-type" className="text-xs font-semibold">
                I am a
              </label>
              <select id="t-type" name="type" defaultValue="" className={field}>
                <option value="" disabled>
                  Choose one
                </option>
                {talentTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <label htmlFor="t-links" className="text-xs font-semibold">
                Link to your music or page{" "}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <input
                id="t-links"
                name="links"
                maxLength={300}
                className={field}
                placeholder="@yourhandle"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="t-release" className="text-xs font-semibold">
                When are you releasing?{" "}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <input id="t-release" name="release" maxLength={100} className={field} />
            </div>
            <div className="grid gap-2">
              <label htmlFor="t-budget" className="text-xs font-semibold">
                Your budget <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <input
                id="t-budget"
                name="budget"
                maxLength={100}
                className={field}
                placeholder="A range is fine"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="t-need" className="text-xs font-semibold">
                What do you need help with?
              </label>
              <textarea id="t-need" name="need" rows={4} maxLength={1000} className={field} />
            </div>
            {error && (
              <p id="apply-error" role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" className="h-12 w-full rounded-none shadow-none">
              Continue on WhatsApp <ArrowUpRight />
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
