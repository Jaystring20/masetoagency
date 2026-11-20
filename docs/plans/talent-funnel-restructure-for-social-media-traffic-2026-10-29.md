# Talent funnel: restructure for social-media traffic

Visitors arrive cold from an Instagram/TikTok/X post, on a phone, with a few seconds of attention. The page has to hook them on the first screen, make them feel seen, earn belief, then make booking feel small and safe. Same dark minimal look; no new decoration.

## What's wrong today

- Opening line ("Your talent is ready. Is your team?") is clever but abstract; it doesn't name a moment the talent has lived.
- The ₦50,000 price shows in the first button, before any value is built. Cold visitors bounce on price first.
- "Who it's for" comes after the promise; social visitors need to know "is this for me?" immediately.
- Belief is thin: the only proof is a demo story near the middle. Nothing about Maseto himself (why trust him) sits near the top.
- Planner and booking form are two separate steps at the bottom: two asks instead of one.
- No urgency or reason to act now; no reassurance right next to the button.
- On mobile, the booking button disappears once you scroll past the opening.

## New order (one job per section)

```text
1. Hook        – name the pain in their words + who it's for + one button
2. Mirror      – "If this is you..." 3 short, specific situations
3. Cost        – what staying stuck costs (missed bookings, wasted promo money)
4. Guide       – Maseto: who he is, why he's in a position to help (City Plug, Lagos scene)
5. Plan        – 3 steps: Session -> Written plan -> We run it with you
6. Proof       – case study (demo label stays) + "what you'll walk out with"
7. Offer       – value stacked first, then ₦50,000, then 14-day credit as risk-reducer
8. Objections  – FAQ rewritten as the real doubts (cost, "am I too small", online, what if I don't sign)
9. Apply       – planner + form merged into one guided step ending in WhatsApp
10. Last call  – one-line close + button
```

## Copy direction (drafts, for you to approve)

- Hook headline: "You're putting in the work. Why isn't it paying yet?" Sub: "For musicians, comedians, creators, actors and models in Nigeria who are tired of guessing. One session with Maseto, one written plan for your next 90 days."
- Tag line above headline naming the audience so they self-identify in one glance.
- Button: "Get my plan" (price revealed in the Offer section, not the first button).
- Mirror lines in first person: "I drop a song and it dies in a week." / "I get booked, but the money never makes sense." / "I'm doing my own promo, bookings and DMs."
- Cost: short and honest, no fake numbers.
- Guide: 2-3 sentences about Maseto in first person; uses the bio you'll type. Placeholder until then, clearly marked.
- Offer: list what's included, its use, then price; "If you sign within 14 days, the ₦50,000 comes off your package."
- Tone: plain, Nigerian-English friendly, confident, no hype words ("unlock", "elevate", "game-changer").

## Conversion details

- Sticky bottom "Get my plan" bar on phones, appears after the opening, hides when the form is on screen.
- Small reassurance under every button: "Replies on WhatsApp within 24 hours · Online or in Lagos".
- Optional honest scarcity only if true (e.g. "X sessions a week") — you'll confirm the number or we leave it out.
- Social-friendly link tags (?from=instagram) recorded as the post source in the existing privacy-safe counts, so you can see which post brings bookings.
- Share preview (title, description, image) rewritten to match the new hook.

## What I need from you

- Your short bio / why you started (for the Guide section).
- Confirm reply time (24 hours?) and online sessions.
- Real weekly session limit, or none.

## Technical notes

- Changes stay in `src/routes/talent.tsx` copy/sections; planner logic, WhatsApp builder, case-study module and analytics allowlist reused. Add a `source` property (fixed allowlist: instagram, tiktok, x, whatsapp, other) to analytics and its test.
- Sticky bar via IntersectionObserver on hero and #apply; CSS-only transition.
- Update head() title/description/og to the new hook.
- Run existing vitest suites after changes; Playwright check at 393x647 and 1280x1800.
