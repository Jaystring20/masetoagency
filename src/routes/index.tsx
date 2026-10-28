import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import mark from "@/assets/maseto-mark.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maseto Agency | Where ideas and brands come to life" },
      {
        name: "description",
        content:
          "Lagos creative agency for artists and brands: rollouts, content, influencer campaigns, PR and real-world moves.",
      },
      { property: "og:title", content: "Maseto Agency | Where ideas and brands come to life" },
      {
        property: "og:description",
        content: "Strategy, creative and content from one team. Artists and businesses, Lagos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ticker = [
  "Rollouts", "Content", "Influencer campaigns", "PR", "Club & radio runs",
  "Artist management", "Brand management", "Ads",
];

const artists = [
  ["Rollout & release planning", "A clear 6-week plan: content, timing, club tours, radio and campus runs, and performance spots that build real fans."],
  ["Influencer seeding", "We match your song with creators whose audiences actually engage, so it gets used, shared and talked about."],
  ["Content & visual direction", "Concepts, shoots and short-form content that make people see the song, not just hear it."],
  ["Artist management", "Strategy, bookings, brand deals and career growth, handled, so you can focus on the music."],
];

const businesses = [
  ["Brand management", "Positioning, identity, PR and a consistent voice across every channel your customers see."],
  ["Influencer partnerships", "From the biggest names to UGC creators. We handle outreach, negotiation and reporting so campaigns feel authentic and deliver."],
  ["Content & marketing", "Monthly content plans, creative direction, campaigns, launches and offline activations."],
  ["Advertising", "Meta and TikTok ads with creatives that stop the scroll, plus clear reporting on what your money did."],
];

const pillars = [
  ["Creator access", "We work with some of Africa's biggest creators, and we know what makes audiences pay attention."],
  ["Online and offline", "Feeds and timelines, plus clubs, campuses, radio and the rooms where Lagos culture actually happens."],
  ["Done properly", "Clear agreements, clear credits and clear reporting. You always know what you're paying for."],
];

const steps = [
  ["Strategy Session", "₦50,000 / 60-90 min", "We audit your brand, content and next moves, then send you a written action plan."],
  ["Pick your package", "Release, Content, Marketing, Ads", "Choose the retainer that fixes what we found. Sign within 14 days and your session fee counts toward it."],
  ["Full brand management", "Monthly / 3-month minimum", "Content, marketing, ads and PR together, run by one team that knows your brand inside out."],
];

function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Offer id="artists" label="For artists" title={<>Release music that<br />actually moves.</>}
          body="A good song dropped into silence goes nowhere. We plan the rollout online and offline, so your release becomes a moment people talk about."
          items={artists} />
        <Offer id="businesses" label="For businesses" title={<>Be seen, trusted<br />and chosen.</>}
          body="Brand management, content, marketing and ads, built around your goals. You get one team that thinks about the whole picture."
          items={businesses} />
        <Pillars />
        <Steps />
        <Contact />
      </main>
      <footer className="border-t border-foreground/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="display text-base text-foreground">Maseto Agency</span>
          <span>Lagos, Nigeria. Artist management through City Plug Management.</span>
        </div>
      </footer>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-foreground/80 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-ink">
            <img src={mark.url} alt="" className="h-full w-full object-cover" />
          </span>
          <span className="display truncate text-2xl">Maseto</span>
        </a>
        <nav className="flex items-center gap-6 text-sm">
          <a href="#artists" className="hidden hover:underline underline-offset-4 md:inline">Artists</a>
          <a href="#businesses" className="hidden hover:underline underline-offset-4 md:inline">Businesses</a>
          <a href="#how" className="hidden hover:underline underline-offset-4 md:inline">How it works</a>
          <a href="#contact" className="rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground transition active:scale-[0.98] hover:opacity-90">
            Book a session
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 md:pt-24">
      <p className="label-mono reveal text-muted-foreground">Creative agency & production, Lagos</p>
      <h1 className="display reveal mt-6 text-[17vw] sm:text-7xl md:text-8xl lg:text-[8.5rem]" style={{ animationDelay: "80ms" }}>
        Where ideas<br />and brands<br />
        <span className="inline-block bg-accent px-3 pb-1 pt-2">come to life.</span>
      </h1>
      <div className="reveal mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end" style={{ animationDelay: "160ms" }}>
        <p className="max-w-md text-lg leading-relaxed">
          We build your brand, create the content, and get it in front of the people who matter, through strategy, influencers, PR and real-world moves.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#contact" className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition active:scale-[0.98] hover:opacity-90">Book a Strategy Session</a>
          <a href="#artists" className="rounded-full border border-foreground px-6 py-3 font-medium transition hover:bg-foreground hover:text-background">See what we do</a>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  const row = [...ticker, ...ticker];
  return (
    <div className="overflow-hidden bg-ink py-4 text-accent" aria-label={ticker.join(", ")}>
      <div className="marquee flex w-max gap-8 whitespace-nowrap" aria-hidden>
        {[...row, ...row].map((t, i) => (
          <span key={i} className="display flex items-center gap-8 text-2xl">
            {t}<span className="text-base">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Offer({ id, label, title, body, items }: { id: string; label: string; title: React.ReactNode; body: string; items: string[][] }) {
  return (
    <section id={id} className="scroll-mt-16 border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 md:grid-cols-2 md:gap-16">
        <div className="md:sticky md:top-28 md:self-start">
          <p className="label-mono text-muted-foreground">{label}</p>
          <h2 className="display mt-4 text-5xl md:text-6xl">{title}</h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">{body}</p>
        </div>
        <ol className="border-t border-foreground">
          {items.map(([h, p], i) => (
            <li key={h} className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2 border-b border-border py-7">
              <span className="font-mono text-xs text-muted-foreground pt-1">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-lg font-semibold">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h2 className="display max-w-3xl text-5xl md:text-6xl">
        Strategy, creative and content <span className="bg-accent px-2">from one team.</span>
      </h2>
      <div className="mt-14 grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        {pillars.map(([h, p]) => (
          <div key={h}>
            <h3 className="font-semibold">{h}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section id="how" className="scroll-mt-16 bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <h2 className="display text-5xl md:text-6xl">Start small.<br />Grow with us.</h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-xl bg-ink-foreground/15 md:grid-cols-3">
          {steps.map(([h, meta, p], i) => (
            <div key={h} className="bg-ink p-8">
              <span className="display text-6xl text-accent">{i + 1}</span>
              <h3 className="mt-6 text-lg font-semibold">{h}</h3>
              <p className="mt-2 font-mono text-xs text-accent">{meta}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-foreground/75">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  const field = "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  return (
    <section id="contact" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 md:grid-cols-2">
        <div>
          <h2 className="display text-6xl md:text-7xl">Ready to <span className="bg-accent px-2">move?</span></h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            Tell us who you are and what you're working on. We'll reply within 24 hours to set up your Strategy Session.
          </p>
          <dl className="mt-8 space-y-2 text-sm">
            <div className="flex gap-2"><dt className="font-semibold">WhatsApp</dt><dd className="text-muted-foreground">[Your number]</dd></div>
            <div className="flex gap-2"><dt className="font-semibold">Email</dt><dd className="text-muted-foreground">[Your email]</dd></div>
            <div className="flex gap-2"><dt className="font-semibold">Instagram</dt><dd><a className="underline underline-offset-4" href="https://instagram.com/mrmaseto" target="_blank" rel="noreferrer">@mrmaseto</a></dd></div>
          </dl>
        </div>
        {sent ? (
          <div className="grid place-items-center rounded-xl border border-foreground p-10 text-center">
            <div>
              <p className="display text-4xl">Got it.</p>
              <p className="mt-3 text-sm text-muted-foreground">We'll be in touch within 24 hours.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-foreground p-6 sm:p-8">
            <div className="grid gap-2">
              <label htmlFor="name" className="text-xs font-semibold">Your name or brand</label>
              <input id="name" required className={field} placeholder="Artist or business name" />
            </div>
            <div className="grid gap-2">
              <label htmlFor="type" className="text-xs font-semibold">I am</label>
              <select id="type" className={field}><option>An artist</option><option>A business</option></select>
            </div>
            <div className="grid gap-2">
              <label htmlFor="wa" className="text-xs font-semibold">WhatsApp number</label>
              <input id="wa" type="tel" required className={field} placeholder="+234" />
            </div>
            <div className="grid gap-2">
              <label htmlFor="need" className="text-xs font-semibold">What do you need help with?</label>
              <textarea id="need" rows={4} className={field} placeholder="A release next month, more customers, an influencer campaign..." />
            </div>
            <button type="submit" className="w-full rounded-full bg-primary py-3.5 font-medium text-primary-foreground transition active:scale-[0.98] hover:opacity-90">
              Book a Strategy Session
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
