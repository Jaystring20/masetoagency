# Talent funnel page: /talent

One focused page for artists and talents (musicians, comedians and skit makers, content creators and influencers, actors and models). It has one goal: booking the ₦50,000 Strategy Session over WhatsApp. It uses the same dark, minimal look as the main site, without the full menu.

## Research first (before writing copy)

- Look at how Lagos and African talent agencies and management companies present themselves: their offers, guarantees, how they qualify talents, and what they promise.
- List the real pain points behind the copy: releases nobody hears, no structure or team, bookings that don't pay, brand deals that never come, bad contracts, burnout from doing everything alone.
- I'll share a short summary of the findings with the draft copy.

## Page flow

1. **Opening**: headline aimed at talents ("Your talent is ready. Is your team?" or similar), one line about the problem, and a "Book your Strategy Session, ₦50,000" button. Maseto's portrait.
2. **The problem**: 4 or 5 short pain points written the way talents describe them.
3. **What changes**: what happens with Maseto: a plan, content, the right rooms and creators, bookings, brand deals, management through City Plug Management.
4. **Who it's for**: four plain lines, one each for musicians, comedians and skit makers, creators and influencers, actors and models.
5. **Proof**: real talents with photo, name, and what was done and what happened. These come from you.
6. **The offer**: ₦50,000 Strategy Session, 60 to 90 minutes, written action plan, fee counts toward a package if you sign within 14 days. After that: talent booking and full management.
7. **Short FAQ**: 4 or 5 objections (cost, location, "I'm just starting", what happens after).
8. **Apply**: short form (name, talent type, links, what you need). Sending it opens WhatsApp to +234 708 983 0213 with the details already filled in.
9. Small footer. A "Back to Maseto Agency" link is the only way off the page.

A link to the page will also be added from the main site's artist section.

## Needed from you

- 2 or 3 real talents: name, photo, what you did, and a result you can stand behind, with their permission to show it.
- Confirm the session details (₦50,000, 60 to 90 minutes, 14-day credit) still apply to talents.

Until you send them, I'll use clearly marked placeholder cards for proof, and nothing invented will look like a real client.

## Technical details

- New route `src/routes/talent.tsx` with its own head() (title, description, og, canonical `https://masetoagency.lovable.app/talent`, og:image of the photo shown).
- Reuse the tokens in `src/styles.css`, the Button component, and the in-view reveal.
- Form: zod validation, length limits, `encodeURIComponent` into a `https://wa.me/2347089830213?text=` link. Nothing is stored.
- Add a test that the WhatsApp link holds the encoded fields and the right number.
