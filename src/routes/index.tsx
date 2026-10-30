import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, ArrowRight, Menu as MenuIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/talent-whatsapp";
const HERO_LINE = "End-to-end talent management and influencer-led campaigns that turn artists and brands into real demand. I run Maseto Agency and City Plug Management.";
const ROLES = "Brand Strategist | Talent Manager | Creative Consultant";

const offers = [
  { key: "artists", tab: "For Artists", label: "FOR ARTISTS", title: "Rollouts that make songs move", body: "Rollout plans, creative direction, content, PR, branding and influencer campaigns, online and offline. From club tours and radio to the creators who make a sound trend.", cta: "See the artist offer", to: "/artists" },
  { key: "brands", tab: "For Brands", label: "FOR BRANDS", title: "Influencer & UGC marketing", body: "I connect your brand with the right influencers and UGC creators, then handle outreach, negotiation, content approval and reporting. Campaigns that feel real and actually sell.", cta: "See the brand offer", to: "/brands" },
] as const;

function WhatIDo() {
  const [active, setActive] = useState<"artists" | "brands">("artists");
  return (
    <section id="what" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pb-10 sm:pt-16">
        <p className="label-mono text-muted-foreground">WHAT I DO</p>
        <div role="tablist" aria-label="Services" className="mt-6 hidden w-fit border border-border p-1 text-sm md:flex">
          {offers.map((o) => (
            <button key={o.key} role="tab" aria-selected={active === o.key} onClick={() => setActive(o.key)} className={active === o.key ? "bg-primary px-4 py-1.5 text-primary-foreground" : "px-4 py-1.5 text-muted-foreground hover:text-foreground"}>{o.tab}</button>
          ))}
        </div>
        <div className="mt-10 divide-y divide-border md:divide-y-0">
          {offers.map((o) => (
            <div key={o.key} role="tabpanel" className={`py-10 first:pt-0 md:py-0 ${active === o.key ? "" : "md:hidden"}`}>
              <p className="label-mono text-muted-foreground">{o.label}</p>
              <h2 className="section-heading mt-4 max-w-2xl">{o.title}</h2>
              <p className="mt-6 max-w-[55ch] text-lg leading-relaxed text-muted-foreground">{o.body}</p>
              <Link to={o.to} className="mt-8 inline-flex items-center gap-2 font-medium">{o.cta} <ArrowRight className="size-4" /></Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import fullPhoto from "@/assets/maseto-full.jpg";
import woodPhoto from "@/assets/maseto-wood.jpg";

const OG_IMAGE = "https://masetoagency.lovable.app/__l5e/assets-v1/2e9b6529-ffcd-4d0b-92ac-9a084f263e9a/maseto-full.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maseto Agency | Where ideas and brands come to life" },
      {
        name: "description",
        content:
          "Maseto Agency, founded by Maseto in Lagos: rollouts, content, influencer campaigns, PR and real-world moves for artists and brands.",
      },
      { property: "og:title", content: "Maseto Agency | Where ideas and brands come to life" },
      {
        property: "og:description",
        content: "Strategy, creative and content from one team, led by Maseto. Artists and businesses, Lagos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }),
  component: Index,
});

const ticker = ["Rollouts", "Content", "Influencer campaigns", "PR", "Club & radio runs", "Artist management", "Brand management", "Ads"];

const artists = [
  ["Rollout & release planning", "A clear 6-week plan: content, timing, club tours, radio and campus runs, and performance spots that build real fans."],
  ["Influencer seeding", "We match your song with creators whose audiences actually engage, so it gets used, shared and talked about."],
  ["Content & visual direction", "Concepts, shoots and short-form content that make people see the song, not just hear it."],
  ["Artist management", "Strategy, bookings, brand deals and career growth, handled, so you can focus on the music."],
];

const businesses = [
  ["Brand management", "Positioning, identity, PR and a consistent voice across every channel your customers see."],
  ["Influencer partnerships", "From the biggest names to UGC creators. We handle outreach, negotiation and reporting."],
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

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".in-view");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))),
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
      <Header />
      <main>
        <Hero />
        <Ticker />
        <About />
        <WhatIDo />
        <Pillars />
        <Steps />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-10 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="display text-lg text-foreground">Maseto Agency</span>
          <a className="hover:text-foreground" href="/links">All links</a>
          <a className="hover:text-foreground" href="https://instagram.com/mrmaseto" target="_blank" rel="noreferrer">Instagram @mrmaseto</a>
        </div>
      </footer>
    </div>
  );
}

const navLinks: [string, "/artists" | "/brands"][] = [
  ["Artists", "/artists"],
  ["Brands", "/brands"],
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background">
      <div className="page-width agency-header grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:h-[72px] sm:justify-between sm:gap-4">
        <a href="#top" className="flex min-w-0 items-center" aria-label="Maseto home">
          <span className="text-2xl font-bold tracking-tight">Maseto.</span>
        </a>
        <div className="flex shrink-0 items-center gap-4">
          <nav aria-label="Main navigation" className="hidden items-center border border-border p-1 text-sm md:flex">
            {navLinks.map(([label, href], i) => (
              <Link key={href} to={href} className={i === 0 ? "bg-primary px-4 py-1.5 text-primary-foreground" : "px-4 py-1.5 text-muted-foreground transition-colors hover:text-foreground"}>{label}</Link>
            ))}
          </nav>
          <Button asChild variant="outline" className="nav-session hidden rounded-none border-primary bg-transparent text-foreground shadow-none hover:bg-primary hover:text-primary-foreground sm:inline-flex">
            <a href="#contact">Book a session <ArrowUpRight /></a>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex items-center gap-2 text-sm text-foreground md:hidden"
          >
            {open ? <X className="size-4" /> : <MenuIcon className="size-4" />}
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background md:hidden">
          <nav aria-label="Mobile navigation" className="page-width flex flex-col py-1">
            {navLinks.map(([label, href]) => (
              <Link key={href} to={href} onClick={() => setOpen(false)} className="border-b border-border py-4 text-base text-foreground">
                {label}
              </Link>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="flex items-center justify-between py-4 text-base font-medium text-primary">
              Book a Strategy Session <ArrowUpRight className="size-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-stage relative isolate">

      <div className="page-width hero-content flex h-full flex-col justify-center">
        <h1 className="hero-statement reveal max-w-4xl text-6xl font-extrabold leading-[0.98] tracking-tight sm:text-8xl">
          Make them pay attention.
        </h1>
        <p className="hero-description reveal mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{HERO_LINE}</p>
        <div className="hero-actions reveal mt-8 flex flex-wrap items-center gap-6">
          <Button asChild size="lg" className="h-12 rounded-none px-5 shadow-none">
            <a href="#contact">Book a Strategy Session <ArrowUpRight /></a>
          </Button>
          <a href="#about" className="group inline-flex items-center gap-2 text-sm underline decoration-border underline-offset-8 hover:decoration-foreground">Meet Toby <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></a>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="border-y border-border" aria-label={ticker.join(", ")}>
      <div className="page-width grid grid-cols-2 gap-x-6 gap-y-4 py-7 text-sm text-muted-foreground md:grid-cols-4">
        {["Creative & content", "Artist management", "Brand management", "Campaigns & PR"].map((service) => <span key={service}>{service}</span>)}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-20 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-20">
        <div className="in-view">
          <img src={fullPhoto} alt="Toby, founder of Maseto Agency, with arms crossed" loading="lazy" className="photo aspect-[4/5] w-full object-cover object-top" />
        </div>
        <div className="in-view">
          <p className="label-mono text-muted-foreground">About</p>
          <h2 className="section-heading mt-4">Hi, I'm Toby.</h2>
          <p className="label-mono mt-4 tracking-[0.18em] text-muted-foreground">{ROLES}</p>
          <p className="mt-8 max-w-[40ch] text-2xl leading-snug text-foreground">Most people just chase viral moments. My job is turning attention into real fans and real brand deals.</p>
          <div className="mt-6 max-w-[52ch] space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Alongside my work heading talent operations at City Plug Management, managing talents like Peller, Jarvis, and Jo Blaq, I founded Maseto Agency to give artists and businesses a dedicated team behind their growth.</p>
            <p>Over the last two years, I've worked with top creators and influencers like Mummy Wa, Miss Techy, Gilmore, Folagbde Banks (Mama Deola) and Regina Daniels, and executed rollouts for brands like LG and PUBG Mobile.</p>
            <p>Whether it's planning a song rollout, getting the right influencers on board, or locking down contracts so the money is protected, I handle the whole process end to end.</p>
          </div>
          <a href="https://instagram.com/mrmaseto" target="_blank" rel="noreferrer" className="mt-8 inline-block text-sm text-foreground underline decoration-primary underline-offset-8">Follow @mrmaseto</a>
        </div>
      </div>
    </section>
  );
}

function Offer({ id, label, title, body, items }: { id: string; label?: string; title: ReactNode; body: string; items: string[][] }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pb-10 sm:pt-16">
        <div className="in-view max-w-3xl">
          {label && <p className="label-mono text-primary">{label}</p>}
          <h2 className="section-heading mt-4">{title}</h2>
          <p className="mt-6 max-w-[55ch] leading-relaxed text-muted-foreground">{body}</p>
        </div>
        <div className={id === "businesses" ? "mt-10 divide-y divide-border" : "mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2"}>
          {items.map(([h, p]) => (
            <div key={h} className={id === "businesses" ? "in-view grid gap-4 py-7 md:grid-cols-[1fr_1.4fr]" : "in-view border-t border-border pt-6"}>
              <h3 className="text-xl font-medium">{h}</h3>
              <p className="max-w-[48ch] leading-relaxed text-muted-foreground">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-20">
        <h2 className="section-heading in-view max-w-3xl">
          Strategy, creative and content <span className="text-primary">from one team.</span>
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {pillars.map(([h, p]) => (
            <div key={h} className="in-view">
              <h3 className="font-semibold">{h}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section id="how" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pb-10 sm:pt-16">
        <h2 className="section-heading in-view">Start small. Grow with us.</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {steps.map(([h, meta, p], i) => (
            <div key={h} className="in-view border-t border-border pt-6">
              <span className="font-mono text-sm text-primary">{i + 1}</span>
              <h3 className="mt-6 text-lg font-semibold">{h}</h3>
              <p className="mt-2 font-mono text-xs text-primary">{meta}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const d = new FormData(e.currentTarget); window.open(buildWhatsAppUrl("Hi Maseto, I'd like to book a Strategy Session.", [["Name", d.get("name")], ["I am", d.get("type")], ["What I need", d.get("need")]]), "_blank", "noopener"); setSent(true); };
  const field = "w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <section id="contact" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-16 md:grid-cols-2">
        <div className="in-view">
          <h2 className="section-heading">Ready to <span className="text-primary">move?</span></h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            Tell us who you are and what you're working on. We'll reply within 24 hours to set up your Strategy Session.
          </p>
          <dl className="mt-8 space-y-2 text-sm">
            <div className="flex gap-3"><dt className="font-semibold">WhatsApp</dt><dd className="text-muted-foreground">+234 708 983 0213</dd></div>
            <div className="flex gap-3"><dt className="font-semibold">Email</dt><dd className="text-muted-foreground">oatahmathew@gmail.com</dd></div>
          </dl>
          <img src={woodPhoto} alt="Toby leaning against a wooden wall" loading="lazy" className="photo mt-10 aspect-[16/10] w-full rounded-none object-cover object-[50%_35%]" />
        </div>
        {sent ? (
          <div className="grid place-items-center rounded-none border border-border bg-card p-10 text-center md:self-start">
            <div>
              <p className="display text-4xl">Got it.</p>
              <p className="mt-3 text-sm text-muted-foreground">WhatsApp opened with your details. Press send and we'll reply within 24 hours.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="in-view space-y-6 md:self-start">
            <div className="grid gap-2">
              <label htmlFor="name" className="text-xs font-semibold">Your name or brand</label>
              <input id="name" name="name" maxLength={100} required className={field} placeholder="Artist or business name" />
            </div>
            <div className="grid gap-2">
              <label htmlFor="type" className="text-xs font-semibold">I am</label>
              <select id="type" name="type" className={field}><option>An artist</option><option>A business</option></select>
            </div>
            <div className="grid gap-2">
              <label htmlFor="need" className="text-xs font-semibold">What do you need help with?</label>
              <textarea id="need" name="need" maxLength={1000} rows={4} className={field} placeholder="A release next month, more customers, an influencer campaign..." />
            </div>
            <Button type="submit" className="h-12 w-full rounded-none shadow-none">
              Book a Strategy Session <ArrowUpRight />
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
