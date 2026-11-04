import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { shareImageMeta } from "@/lib/share-preview";
import { SITE_URL } from "@/lib/site";
import { buildTalentWhatsAppUrl, talentSchema, talentTypes } from "@/lib/talent-whatsapp";
import { talentTracker } from "@/lib/talent-analytics";
import { TalentAnalyticsConsent } from "@/components/talent-analytics-consent";

type TalentType = (typeof talentTypes)[number];

// Edit the Artists page wording here.
const HEADLINE = "Your song deserves a real rollout.";
const INTRO =
  "Rollout plans, creative direction, content, PR, branding and influencer campaigns, online and offline, built around your release.";
const PRICE = "₦30,000";
const URL_SELF = `${SITE_URL}/artists`;
const TITLE = `${HEADLINE} | Maseto Agency`;
const DESC =
  "Artist rollouts by Maseto: release planning, influencer campaigns and management for artists in Nigeria. Book a Strategy Session on WhatsApp.";
const REASSURE = "Replies on WhatsApp within 24 hours · Online or in Lagos";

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

const steps = [
  [
    "Book the session",
    "60–90 minutes with Maseto, online or in Lagos. We go through your work, pages and current moves.",
  ],
  [
    "Get your written plan",
    "What to release, post and push for the next 90 days, and why. Yours to keep.",
  ],
  [
    "Run it, or run it with us",
    "Do it yourself, or pick a package and we handle bookings, brand deals, content and the right rooms.",
  ],
];

function TalentPage() {
  useEffect(() => {
    talentTracker.setSource(new URLSearchParams(window.location.search).get("from"));
  }, []);
  return (
    <div className="min-h-screen">
      <SiteHeader bookHref="#apply" bookLabel="Book my session" />
      <TalentAnalyticsConsent />
      <main>
        <section id="top" className="page-width py-16 text-center md:py-24">
          <h1 className="display mx-auto max-w-4xl text-5xl leading-[0.95] sm:text-7xl">
            {HEADLINE}
          </h1>
          <p className="mx-auto mt-8 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
            {INTRO}
          </p>
          <div className="mt-10 flex flex-col items-center">
            <Button asChild size="lg" className="h-12 rounded-none px-6 shadow-none">
              <a href="#apply">
                Book my session <ArrowUpRight />
              </a>
            </Button>
            <p className="mt-3 text-xs text-muted-foreground">{REASSURE}</p>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="page-width py-16 md:py-20">
            <p className="label-mono text-muted-foreground">How it works</p>
            <h2 className="section-heading mt-4">Three steps. No guessing.</h2>
            <ol className="mt-12 grid gap-10 sm:grid-cols-3">
              {steps.map(([h, p], i) => (
                <li key={h} className="border-t border-border pt-6">
                  <p className="display text-4xl">0{i + 1}</p>
                  <h3 className="mt-3 text-lg font-medium">{h}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ApplyForm />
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

function ApplyForm() {
  const [type, setType] = useState<TalentType>(talentTypes[0]);
  const [error, setError] = useState<string | null>(null);
  const field =
    "w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring";
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = talentSchema.safeParse(Object.fromEntries(f));
    if (!parsed.success)
      return setError(parsed.error.issues[0]?.message ?? "Please check the form");
    setError(null);
    talentTracker.track("talent_booking_submitted");
    talentTracker.track("talent_whatsapp_continue");
    window.open(buildTalentWhatsAppUrl(parsed.data, undefined), "_blank", "noopener");
  };
  return (
    <section id="apply" className="scroll-mt-4 border-t border-border">
      <div className="page-width grid gap-14 py-16 md:grid-cols-2 md:py-20">
        <div>
          <p className="label-mono text-muted-foreground">Book my session</p>
          <h2 className="section-heading mt-4">The Strategy Session</h2>
          <p className="display mt-8 text-6xl">{PRICE}</p>
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            60–90 minutes · online or in Lagos
          </p>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            You leave with a written 90-day plan. If you sign a package within 14 days, the {PRICE}{" "}
            comes off it.
          </p>
          <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
            Fill this in and WhatsApp opens with your details ready to send. We reply within 24
            hours to set a time.
          </p>
        </div>
        <form onSubmit={onSubmit} className="space-y-6" noValidate>
          <div className="grid gap-2">
            <label htmlFor="t-name" className="text-xs font-semibold">
              Name or stage name
            </label>
            <input id="t-name" name="name" maxLength={100} required className={field} />
          </div>
          <div className="grid gap-2">
            <label htmlFor="t-type" className="text-xs font-semibold">
              I am a
            </label>
            <select
              id="t-type"
              name="type"
              value={type}
              onChange={(e) => setType(e.target.value as TalentType)}
              className={field}
            >
              {talentTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="grid gap-2">
            <label htmlFor="t-links" className="text-xs font-semibold">
              Links (Instagram, TikTok, music)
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
            <label htmlFor="t-need" className="text-xs font-semibold">
              What do you need help with?
            </label>
            <textarea
              id="t-need"
              name="need"
              rows={4}
              maxLength={1000}
              required
              className={field}
              placeholder="A release next month, more bookings, brand deals..."
            />
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" className="h-12 w-full rounded-none shadow-none">
            Continue on WhatsApp <ArrowUpRight />
          </Button>
        </form>
      </div>
    </section>
  );
}
