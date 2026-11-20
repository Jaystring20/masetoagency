# Maseto: dark, minimal, founder-led redesign

Reference: mofeade.com (founder-as-brand site: big portrait, short bio, what he does, ways to work with him). We keep that structure but make it darker, quieter and more editorial.

## Look and feel

- Whole site in dark mode only: near-black warm charcoal background, soft off-white text, one accent kept from the logo (the signal yellow), used sparingly (one highlight word, buttons, small marks).
- Same tall block headline font, plain sans for reading. More empty space, fewer lines and boxes.
- Photos treated consistently: slightly desaturated with a gentle dark fade so they sit inside the dark page.

## Where Maseto's photos go

1. **Opening (hero):** split layout. Left: "Where ideas and brands come to life", one line of copy, "Book a Strategy Session". Right: the tall full-length photo (red jacket, arms crossed) as a tall portrait, fading into the dark background.
2. **About Maseto (new section, like Mofe Ade's bio):** the close-up headshot (denim vest, grey wall) beside a short bio: founder of Maseto Agency, works with artists and brands in Lagos, artist management through City Plug Management. I'll write a draft bio for you to correct.
3. **Before the contact form:** the warm wood-panel photo (black shirt, looking away) as a wide image strip next to "Ready to move?", giving a personal sign-off.

## Page order

Header (logo, links, Book a session) / Hero with portrait / short services strip (single moving line, kept) / About Maseto / For artists / For businesses / Why Maseto (three points) / How it works (₦50,000 session, packages, full management) / Contact with photo and form / footer with Instagram.

## Motion

Gentle fade-up as sections appear, slow photo zoom on load in the hero; all switched off for visitors who prefer reduced motion.

## Technical details

- Upload the three photos as hosted assets; import pointers in `src/routes/index.tsx`.
- Rewrite tokens in `src/styles.css` to a single dark palette (oklch), remove light values.
- Add About section component; restyle Offer/Pillars/Steps/Contact for dark; replace numbered row lists with a 2-column card-less grid.
- Scroll reveal via IntersectionObserver (no scroll listeners); keep reduced-motion guard.
- Update page title/description to mention Maseto as founder.

## Still needed from you

Real WhatsApp number, email, and a short true bio (I'll draft placeholder copy until then).
