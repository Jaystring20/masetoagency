import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import mark from "@/assets/maseto-logo.svg";
import portrait from "@/assets/maseto-portrait.jpg";
import { buildTalentWhatsAppUrl, talentSchema, talentTypes } from "@/lib/talent-whatsapp";
import { buildSessionFocus, challenges, focusToText, goals, sessionFocusSchema, type SessionFocus } from "@/lib/session-focus";
import { talentTracker } from "@/lib/talent-analytics";
import { TalentAnalyticsConsent } from "@/components/talent-analytics-consent";

type TalentType = (typeof talentTypes)[number];
import { approvedPhoto, approvedQuote, canPublishStory, talentCaseStudies } from "@/lib/talent-case-studies";

const URL_SELF = "https://masetoagency.lovable.app/talent";
const TITLE = "For talents | Maseto Agency talent booking & management";
const DESC = "Musicians, comedians, creators, actors and models: book a ₦50,000 Strategy Session with Maseto and leave with a written plan for your next move.";

export const Route = createFileRoute("/talent")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL_SELF },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
  }),
  component: TalentPage,
});

const pains = [
  ["You drop, and nothing happens.", "The work is good. It just lands in silence because there was no plan behind it."],
  ["You're doing everything alone.", "Creating, posting, chasing shows, answering DMs. The talent gets the least of your time."],
  ["Bookings come, money doesn't.", "Late payments, no contracts, fees you agreed to because nobody negotiated for you."],
  ["Brands scroll past you.", "Your numbers are fine, but your page doesn't tell a brand why you're worth paying."],
  ["You can't tell what's working.", "You're busy every week, but you can't say what moved anything."],
];

const changes = [
  ["A plan you can follow", "What to release, post and push, week by week, and why."],
  ["Content that fits you", "Concepts, shoots and short-form content built around who you are, not trends you copy."],
  ["The right rooms and creators", "Clubs, campuses, radio, sets, and creators whose audiences actually show up."],
  ["Bookings and brand deals, handled", "We pitch, negotiate and put it in writing, so you get paid properly."],
  ["Management when you're ready", "Long-term artist management through City Plug Management."],
];

const forWho = [
  ["Musicians", "Singles, EPs and rollouts that turn listeners into fans."],
  ["Comedians & skit makers", "From viral clips to paid shows, collaborations and brand work."],
  ["Content creators & influencers", "A clearer brand, better deals and fewer one-off jobs."],
  ["Actors & models", "Positioning, portfolio direction and getting in front of the right people."],
];

const faqs = [
  ["Why pay ₦50,000 before working together?", "The session is real work: we audit what you have and send a written plan you keep either way. If you sign a package within 14 days, the fee counts toward it."],
  ["I'm just starting. Is this for me?", "Yes, if you're serious. Starting with a plan saves you from spending money on the wrong things."],
  ["Do I need to be in Lagos?", "No. Sessions can happen online. Some offline moves, like club and campus runs, are Lagos-based."],
  ["What happens after the session?", "You get your action plan. You can run it yourself, or pick a package and we run it with you."],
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

function TalentPage() {
  useReveal();
  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="page-width flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" aria-label="Maseto Agency home">
            <img src={mark} alt="" className="h-8 w-8 object-contain" />
            <span className="display whitespace-nowrap text-xl">MASETO AGENCY</span>
          </Link>
          <Button asChild variant="outline" className="rounded-none border-primary bg-transparent shadow-none hover:bg-primary hover:text-primary-foreground">
            <a href="#apply">Book a session <ArrowUpRight /></a>
          </Button>
        </div>
      </header>

      <TalentAnalyticsConsent />

      <main>
        <section className="page-width grid gap-12 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-24">
          <div>
            <p className="label-mono text-primary">For artists & talents</p>
            <h1 className="display mt-5 text-5xl leading-[0.95] sm:text-7xl">Your talent is ready. <span className="text-primary">Is your team?</span></h1>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
              Talent gets you noticed. Planning, positioning and the right people keep you booked. Start with one session and a written plan.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button asChild size="lg" className="h-12 rounded-none px-5 shadow-none">
                <a href="#apply">Book your Strategy Session, ₦50,000 <ArrowUpRight /></a>
              </Button>
              <a href="#offer" className="text-sm underline decoration-border underline-offset-8 hover:decoration-foreground">What you get</a>
            </div>
          </div>
          <img src={portrait} alt="Maseto, founder of Maseto Agency" className="photo aspect-[4/5] w-full max-w-sm object-cover md:justify-self-end" fetchPriority="high" />
        </section>

        <Block label="Sound familiar?" title="Talent isn't the problem.">
          <div className="mt-12 divide-y divide-border border-y border-border">
            {pains.map(([h, p]) => (
              <div key={h} className="in-view grid gap-3 py-6 md:grid-cols-[1fr_1.3fr]">
                <h3 className="text-xl font-medium">{h}</h3>
                <p className="max-w-[50ch] leading-relaxed text-muted-foreground">{p}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block label="With Maseto" title="One team behind your next move.">
          <div className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {changes.map(([h, p]) => (
              <div key={h} className="in-view border-t border-border pt-6">
                <h3 className="text-lg font-medium">{h}</h3>
                <p className="mt-2 max-w-[46ch] leading-relaxed text-muted-foreground">{p}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block label="Who it's for" title="Not only musicians.">
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {forWho.map(([h, p]) => (
              <div key={h} className="in-view">
                <h3 className="font-semibold">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block label="Case studies" title="Behind the next move.">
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
              <p className="label-mono text-primary">The first step</p>
              <h2 className="section-heading mt-4">Strategy Session</h2>
              <p className="display mt-6 text-6xl text-primary">₦50,000</p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">60-90 minutes</p>
            </div>
            <ul className="in-view space-y-5 self-end text-muted-foreground">
              <li className="border-t border-border pt-5"><span className="text-foreground">Audit</span> of your music or content, pages and current moves.</li>
              <li className="border-t border-border pt-5"><span className="text-foreground">Written action plan</span> you keep, whatever you decide.</li>
              <li className="border-t border-border pt-5"><span className="text-foreground">Fee credited</span> toward a package if you sign within 14 days.</li>
              <li className="border-t border-border pt-5"><span className="text-foreground">Then:</span> talent booking, packages, or full management.</li>
            </ul>
          </div>
        </section>

        <Block label="Questions" title="Before you book.">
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
      </main>

      <footer className="border-t border-border">
        <div className="page-width flex flex-col gap-3 py-10 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <Link to="/" className="inline-flex items-center gap-2 hover:text-foreground"><ArrowLeft className="size-3" /> Back to Maseto Agency</Link>
          <span>Artist management through City Plug Management.</span>
        </div>
      </footer>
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
          <p className="eyebrow">Before you book</p>
          <h2 className="section-heading mt-4">Plan your <span className="text-primary">session.</span></h2>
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
          <h2 className="section-heading">Book your <span className="text-primary">session.</span></h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            Fill this in and WhatsApp opens with your details{focus ? " and session focus" : ""} ready to send. We'll reply to set a time.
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
