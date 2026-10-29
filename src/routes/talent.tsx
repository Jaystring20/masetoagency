import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import mark from "@/assets/maseto-logo.svg";
import portrait from "@/assets/maseto-portrait.jpg";
import wood from "@/assets/maseto-wood.jpg";
import { buildTalentWhatsAppUrl, talentSchema, talentTypes } from "@/lib/talent-whatsapp";
import { buildSessionFocus, challenges, focusToText, goals, sessionFocusSchema, type SessionFocus } from "@/lib/session-focus";
import { talentTracker } from "@/lib/talent-analytics";
import { TalentAnalyticsConsent } from "@/components/talent-analytics-consent";

type TalentType = (typeof talentTypes)[number];
import { approvedPhoto, approvedQuote, canPublishStory, talentCaseStudies } from "@/lib/talent-case-studies";


const URL_SELF = "https://masetoagency.lovable.app/talent";
const TITLE = "You're putting in the work. Why isn't it paying yet? | Maseto Agency";
const DESC = "For musicians, comedians, creators, actors and models in Nigeria who are tired of guessing. One session with Maseto, one written plan for your next 90 days.";
const REASSURE = "Replies on WhatsApp within 24 hours · Online or in Lagos";

export const Route = createFileRoute("/talent")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: "You're putting in the work. Why isn't it paying yet?" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL_SELF },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
  }),
  component: TalentPage,
});

const mirror = [
  "“I drop a song and it dies in a week.”",
  "“I get booked, but the money never makes sense.”",
  "“I'm doing my own promo, bookings and DMs.”",
  "“Brands follow me, but nobody pays me.”",
];

const costs = [
  ["Promo money spent on the wrong things", "Boosts, blogs and features that bring views, not fans or bookings."],
  ["Shows you underpriced", "No contract, no negotiation, late payment. You take what's offered."],
  ["Months you can't get back", "Busy every week, but nothing you can point to that moved."],
];

const steps = [
  ["Book the session", "60–90 minutes with Maseto, online or in Lagos. We go through your work, pages and current moves."],
  ["Get your written plan", "What to release, post and push for the next 90 days, and why. Yours to keep."],
  ["Run it, or run it with us", "Do it yourself, or pick a package and we handle bookings, brand deals, content and the right rooms."],
];

const forWho = ["Musicians", "Comedians & skit makers", "Creators & influencers", "Actors & models"];

const faqs = [
  ["Why pay ₦50,000 before working together?", "Because the session is real work. We audit what you have and send a written plan you keep either way. If you sign a package within 14 days, the ₦50,000 comes off it."],
  ["Am I too small for this?", "No. If you're serious, starting with a plan stops you spending money on the wrong things. Small is when it matters most."],
  ["What if I don't sign after?", "You still leave with your plan. No pressure, no follow-up spam."],
  ["Do I need to be in Lagos?", "No. Sessions happen online. Some offline moves, like club and campus runs, are Lagos-based."],
  ["Is this only for musicians?", "No. Comedians, skit makers, creators, influencers, actors and models too."],
];

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".in-view").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Phone-only bottom bar: shows after the opening, hides while the booking form is on screen. */
function useStickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const apply = document.getElementById("apply");
    if (!hero || !apply) return;
    const state = { hero: true, apply: false };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.target === hero) state.hero = e.isIntersecting; else state.apply = e.isIntersecting; });
      setShow(!state.hero && !state.apply);
    });
    io.observe(hero); io.observe(apply);
    return () => io.disconnect();
  }, []);
  return show;
}

function Cta({ children = "Get my plan" }: { children?: React.ReactNode }) {
  return (
    <div>
      <Button asChild size="lg" className="h-12 rounded-none px-6 shadow-none">
        <a href="#apply">{children} <ArrowUpRight /></a>
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">{REASSURE}</p>
    </div>
  );
}

function TalentPage() {
  useReveal();
  const sticky = useStickyCta();
  useEffect(() => { talentTracker.setSource(new URLSearchParams(window.location.search).get("from")); }, []);
  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="page-width flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" aria-label="Maseto Agency home">
            <img src={mark} alt="" className="h-8 w-8 object-contain" />
            <span className="display whitespace-nowrap text-xl">MASETO AGENCY</span>
          </Link>
          <Button asChild variant="outline" className="hidden rounded-none border-primary bg-transparent shadow-none hover:bg-primary hover:text-primary-foreground sm:inline-flex">
            <a href="#apply">Get my plan <ArrowUpRight /></a>
          </Button>
        </div>
      </header>

      <TalentAnalyticsConsent />

      <main>
        <section id="top" className="page-width grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-24">
          <div>
            <p className="label-mono text-primary">{forWho.join(" · ")}</p>
            <h1 className="display mt-5 text-5xl leading-[0.95] sm:text-7xl">You're putting in the work. <span className="text-primary">Why isn't it paying yet?</span></h1>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
              For talents in Nigeria who are tired of guessing. One session with Maseto, one written plan for your next 90 days.
            </p>
            <div className="mt-8"><Cta /></div>
          </div>
          <img src={portrait} alt="Maseto, founder of Maseto Agency" className="photo aspect-[4/5] w-full max-w-sm object-cover md:justify-self-end" fetchPriority="high" />
        </section>

        <Block label="If this is you" title="Talent isn't the problem.">
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {mirror.map((m) => <li key={m} className="in-view py-5 text-xl font-medium sm:text-2xl">{m}</li>)}
          </ul>
          <p className="mt-8 max-w-[52ch] leading-relaxed text-muted-foreground">You don't need more talent. You need a plan, the right people, and someone negotiating for you.</p>
        </Block>

        <Block label="What it's costing you" title="Staying stuck isn't free.">
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {costs.map(([h, p]) => (
              <div key={h} className="in-view border-t border-border pt-6">
                <h3 className="text-lg font-medium">{h}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p}</p>
              </div>
            ))}
          </div>
        </Block>

        <section className="border-t border-border bg-card">
          <div className="page-width grid gap-10 py-20 md:grid-cols-[0.8fr_1.2fr] md:items-center md:py-24">
            <img src={wood} alt="Maseto in a wood-panelled room" loading="lazy" className="photo aspect-[4/5] w-full max-w-xs object-cover" />
            <div className="in-view">
              <p className="label-mono text-primary">Who you'll be talking to</p>
              <h2 className="section-heading mt-4">Maseto.</h2>
              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
                I work inside Lagos culture every week: clubs, campuses, radio, shoots and creators. Through City Plug Management I manage talents long-term, so I know what actually moves a career and what just burns money.
              </p>
              <p className="mt-4 text-xs text-muted-foreground">Founder, Maseto Agency · City Plug Management</p>
            </div>
          </div>
        </section>

        <Block label="How it works" title="Three steps. No guessing.">
          <ol className="mt-12 grid gap-10 sm:grid-cols-3">
            {steps.map(([h, p], i) => (
              <li key={h} className="in-view border-t border-border pt-6">
                <p className="display text-4xl text-primary">0{i + 1}</p>
                <h3 className="mt-3 text-lg font-medium">{h}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block label="Case studies" title="What a plan can change.">
          <div className="mt-12 space-y-12">
            {talentCaseStudies.filter(canPublishStory).map((story) => {
              const photo = approvedPhoto(story);
              const quote = approvedQuote(story);
              return (
                <article key={story.id} className="border-y border-border py-8">
                  {story.demo && <p className="label-mono text-primary">Demo story · Not a Maseto client result</p>}
                  <div className="mt-5 grid gap-8 md:grid-cols-[1fr_1.3fr]">
                    <div>
                      <h3 className="text-2xl font-medium">{story.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{story.discipline}</p>
                      <p className="mt-3 text-sm text-muted-foreground">{story.period}</p>
                      {photo ? <img src={photo.src} alt={photo.alt} loading="lazy" className="photo mt-6 aspect-[4/5] w-full max-w-xs object-cover" /> : <p className="mt-6 border-l-2 border-border pl-4 text-sm text-muted-foreground">{story.demo ? "No artist photo used for this fictional example." : "Artist photo withheld until permission is granted."}</p>}
                    </div>
                    <div className="space-y-6">
                      <div><h4 className="font-medium">The starting point</h4><p className="mt-2 leading-relaxed text-muted-foreground">{story.challenge}</p></div>
                      <div><h4 className="font-medium">The work</h4><p className="mt-2 leading-relaxed text-muted-foreground">{story.work}</p></div>
                    </div>
                  </div>
                  <dl className="mt-8 grid gap-8 border-t border-border pt-8 md:grid-cols-3">
                    {story.outcomes.map((outcome) => <div key={outcome.label}>
                      <dt className="text-sm text-muted-foreground">{outcome.label}</dt>
                      <dd className="mt-3 flex flex-wrap items-center gap-3 text-3xl font-medium"><span className="text-muted-foreground">{outcome.before}</span><span aria-label="to" className="text-lg text-muted-foreground">→</span><span className="text-primary">{outcome.after}</span></dd>
                      <dd className="mt-3 text-xs leading-relaxed text-muted-foreground">{outcome.source}</dd>
                    </div>)}
                  </dl>
                  {story.demo && <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">Ayo and every number above are fictional examples, not achieved results or a guarantee. Real artist stories will replace this example once the outcomes are verified and publication is approved.</p>}
                  {quote ? <figure className="mt-8 border-l-2 border-primary pl-5"><blockquote className="text-lg leading-relaxed">“{quote.text}”</blockquote><figcaption className="mt-3 text-sm text-muted-foreground">{quote.attribution}</figcaption></figure> : <p className="mt-6 text-xs text-muted-foreground">{story.demo ? "No testimonial invented. Real photos and quotes each need the artist’s permission before publication." : "No quote published without the artist’s permission."}</p>}
                </article>
              );
            })}
          </div>
        </Block>

        <section id="offer" className="scroll-mt-4 border-t border-border bg-card">
          <div className="page-width grid gap-12 py-20 md:grid-cols-2 md:py-24">
            <div className="in-view">
              <p className="label-mono text-primary">What you walk out with</p>
              <h2 className="section-heading mt-4">The Strategy Session</h2>
              <ul className="mt-8 space-y-5 text-muted-foreground">
                <li className="border-t border-border pt-5"><span className="text-foreground">An honest audit</span> of your work, pages and current moves.</li>
                <li className="border-t border-border pt-5"><span className="text-foreground">A written 90-day plan</span>: what to release, post and push, and why.</li>
                <li className="border-t border-border pt-5"><span className="text-foreground">Who to work with</span>: the rooms, creators and brands that fit you.</li>
                <li className="border-t border-border pt-5"><span className="text-foreground">Your next step</span>: booking, a package, or full management, only if it makes sense.</li>
              </ul>
            </div>
            <div className="in-view self-end">
              <p className="display text-6xl text-primary">₦50,000</p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">60–90 minutes · online or in Lagos</p>
              <p className="mt-6 max-w-[40ch] leading-relaxed">If you sign a package within 14 days, the ₦50,000 comes off it. If you don't, you keep the plan.</p>
              <div className="mt-8"><Cta>Book my session</Cta></div>
            </div>
          </div>
        </section>

        <Block label="Still thinking?" title="Fair questions.">
          <div className="mt-12 divide-y divide-border border-y border-border">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="cursor-pointer list-none text-lg font-medium marker:hidden">{q}</summary>
                <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </Block>

        <Apply />

        <section className="border-t border-border">
          <div className="page-width py-20 text-center md:py-24">
            <h2 className="section-heading mx-auto max-w-2xl">Your next 90 days can look different.</h2>
            <div className="mt-8 flex justify-center"><Cta /></div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border pb-20 sm:pb-0">
        <div className="page-width flex flex-col gap-3 py-10 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <Link to="/" className="inline-flex items-center gap-2 hover:text-foreground"><ArrowLeft className="size-3" /> Back to Maseto Agency</Link>
          <span>Artist management through City Plug Management.</span>
        </div>
      </footer>

      <div aria-hidden={!sticky} className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur transition-transform duration-300 sm:hidden ${sticky ? "translate-y-0" : "translate-y-full"}`}>
        <Button asChild className="h-12 w-full rounded-none shadow-none"><a href="#apply" tabIndex={sticky ? 0 : -1}>Get my plan <ArrowUpRight /></a></Button>
      </div>
    </div>
  );
}

function Block({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border">
      <div className="page-width py-20 md:py-24">
        <div className="in-view max-w-3xl">
          <p className="label-mono text-primary">{label}</p>
          <h2 className="section-heading mt-4">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Chips({ items, selected, onToggle, label }: { items: readonly { id: string; label: string }[]; selected: string[]; onToggle: (id: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map((it) => {
        const on = selected.includes(it.id);
        return (
          <button key={it.id} type="button" aria-pressed={on} onClick={() => onToggle(it.id)}
            className={`border px-3 py-2 text-sm transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"}`}>
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

function FocusBuilder({ type, focus, setFocus }: { type: TalentType; focus: SessionFocus | null; setFocus: (f: SessionFocus | null) => void }) {
  const [g, setG] = useState<string[]>([]);
  const [c, setC] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const toggle = (list: string[], set: (v: string[]) => void, max?: number) => (id: string) => {
    setFocus(null);
    if (list.includes(id)) set(list.filter((x) => x !== id));
    else if (!max || list.length < max) { talentTracker.track("talent_planning_started"); set([...list, id]); }
  };
  const build = () => {
    const ok = sessionFocusSchema.safeParse({ goals: g, challenges: c, note });
    if (!ok.success) return setError(ok.error.issues[0]?.message ?? "Please check your picks");
    setError(null);
    setFocus(buildSessionFocus({ type, goals: g, challenges: c, note }));
  };
  return (
    <section id="focus" className="scroll-mt-4 border-t border-border">
      <div className="page-width grid gap-14 py-20 md:grid-cols-2 md:py-24">
        <div className="in-view">
          <p className="eyebrow">Step 1 of 2 · optional</p>
          <h2 className="section-heading mt-4">Tell us where <span className="text-primary">you are.</span></h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">Tell us where you want to go and what's in the way. You'll get a focus for your session straight away.</p>
        </div>
        <div className="space-y-8">
          <div className="space-y-3"><p className="text-xs font-semibold">Your goals (up to 3)</p><Chips label="Goals" items={goals} selected={g} onToggle={toggle(g, setG, 3)} /></div>
          <div className="space-y-3"><p className="text-xs font-semibold">What's in the way</p><Chips label="Challenges" items={challenges} selected={c} onToggle={toggle(c, setC)} /></div>
          <div className="grid gap-2">
            <label htmlFor="f-note" className="text-xs font-semibold">In your own words (optional)</label>
            <textarea id="f-note" rows={3} maxLength={500} value={note} onChange={(e) => { if (e.target.value.trim()) talentTracker.track("talent_planning_started"); setNote(e.target.value); setFocus(null); }}
              className="w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring" />
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button type="button" variant="outline" onClick={build} className="h-12 w-full rounded-none shadow-none">Build my session focus</Button>
          {focus && (
            <div aria-live="polite" className="space-y-5 border-l-2 border-primary pl-5">
              <div><p className="eyebrow">Top priority</p><p className="mt-2 text-lg font-semibold">{focus.priority.label}</p><p className="mt-1 text-sm text-muted-foreground">{focus.priority.guidance}</p></div>
              <div><p className="eyebrow">What we'll work on</p>
                <ol className="mt-2 space-y-2 text-sm">{focus.focusAreas.map((a, i) => <li key={a.title}><span className="text-primary">{i + 1}.</span> <strong>{a.title}</strong> <span className="text-muted-foreground">— {a.detail}</span></li>)}</ol></div>
              <div><p className="eyebrow">Bring with you</p><ul className="mt-2 space-y-1 text-sm text-muted-foreground">{focus.bring.map((b) => <li key={b}>— {b}</li>)}</ul></div>
              {focus.note && <blockquote className="text-sm italic text-muted-foreground">“{focus.note}”</blockquote>}
              <a href="#apply" className="inline-flex items-center gap-1 text-sm text-primary underline-offset-4 hover:underline">This will be added to your booking <ArrowUpRight className="size-4" /></a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Apply() {
  const [type, setType] = useState<TalentType>(talentTypes[0]);
  const [focus, setFocus] = useState<SessionFocus | null>(null);
  return (
    <>
      <FocusBuilder type={type} focus={focus} setFocus={setFocus} />
      <ApplyForm type={type} setType={(t) => { if (t !== type) { setType(t); setFocus(null); } }} focus={focus} />
    </>
  );
}

function ApplyForm({ type, setType, focus }: { type: TalentType; setType: (t: TalentType) => void; focus: SessionFocus | null }) {
  const [error, setError] = useState<string | null>(null);
  const field = "w-full rounded-none border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring";
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const parsed = talentSchema.safeParse(Object.fromEntries(f));
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Please check the form");
    setError(null);
    talentTracker.track("talent_booking_submitted");
    talentTracker.track("talent_whatsapp_continue");
    window.open(buildTalentWhatsAppUrl(parsed.data, focus ? focusToText(focus) : undefined), "_blank", "noopener");
  };
  return (
    <section id="apply" className="scroll-mt-4 border-t border-border">
      <div className="page-width grid gap-14 py-20 md:grid-cols-2 md:py-24">
        <div className="in-view">
          <p className="eyebrow">Step 2 of 2</p>
          <h2 className="section-heading mt-4">Get your <span className="text-primary">plan.</span></h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            Fill this in and WhatsApp opens with your details{focus ? " and session focus" : ""} ready to send. We reply within 24 hours to set a time.
          </p>
        </div>
        <form onSubmit={onSubmit} className="space-y-6" noValidate>
          <div className="grid gap-2">
            <label htmlFor="t-name" className="text-xs font-semibold">Name or stage name</label>
            <input id="t-name" name="name" maxLength={100} required className={field} />
          </div>
          <div className="grid gap-2">
            <label htmlFor="t-type" className="text-xs font-semibold">I am a</label>
            <select id="t-type" name="type" value={type} onChange={(e) => setType(e.target.value as TalentType)} className={field}>{talentTypes.map((t) => <option key={t}>{t}</option>)}</select>
          </div>
          <div className="grid gap-2">
            <label htmlFor="t-links" className="text-xs font-semibold">Links (Instagram, TikTok, music)</label>
            <input id="t-links" name="links" maxLength={300} className={field} placeholder="@yourhandle" />
          </div>
          <div className="grid gap-2">
            <label htmlFor="t-need" className="text-xs font-semibold">What do you need help with?</label>
            <textarea id="t-need" name="need" rows={4} maxLength={1000} required className={field} placeholder="A release next month, more bookings, brand deals..." />
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="h-12 w-full rounded-none shadow-none">Continue on WhatsApp <ArrowUpRight /></Button>
        </form>
      </div>
    </section>
  );
}
