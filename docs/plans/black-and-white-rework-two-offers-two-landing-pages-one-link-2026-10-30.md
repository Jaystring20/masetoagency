# Black-and-white rework: two offers, two landing pages, one link page

## Look

- Black background stays. Gold is removed as an accent: buttons, highlights, marks and focus outlines become white on black (or black on white for the main button).
- Logo and browser tab icon redrawn in white.
- Fewer moving parts: keep only the gentle fade-in, drop the photo zoom.
- One main photo on the main site. The outdoor waistcoat photo is removed. Until the new black-and-white portrait arrives, the current portrait is shown in black and white.

## Pages

- **Home (/)**: short intro, About Maseto, the two offers (Artist Rollouts, Brand Services) each linking to its own page, and a WhatsApp contact.
- **/artists**: the current booking page, refocused on rollout planning and influencer marketing for releases. Keeps the session planner, WhatsApp form, demo case study and privacy-safe counts.
- **/brands**: new page for businesses: branding, influencer sourcing, influencer bookings and promotional campaigns. Same layout, WhatsApp button.
- **/links**: a single-column link page like Mofe Ade's Instagram link: For Artists, For Brands, About Me / Website, Strategic Consultation (WhatsApp), and spots for courses and resources (hidden until you have links).
- The old /bookings and /talent addresses send visitors to /artists.

## WhatsApp

Every main button opens WhatsApp on +234 708 983 0213 with a message suited to the page. Tell me if the number changes.

## Easy copy changes

All headlines, descriptions and buttons for each page live in one plain text file per page, so wording can change without touching the layout.

## Needed from you

- The new black-and-white portrait.
- Links for courses and resources.

## Technical details

- `src/styles.css`: set `--primary`/`--accent`/`--ring` to off-white, `--primary-foreground` to near-black; remove `slow-zoom` usage.
- `maseto-logo.svg` fill to off-white; regenerate `public/favicon.png`.
- `src/content/{home,artists,brands,links}.ts` typed copy modules.
- Rename `bookings.tsx` to `artists.tsx`; add `brands.tsx`, `links.tsx`, and redirect routes `bookings.tsx`, `talent.tsx`. Each new route gets its own head().
- `buildWhatsAppUrl(intro, fields)` generalised in `src/lib/talent-whatsapp.ts`; analytics page tag becomes `/artists`; update tests and add one for the brands message.
- Remove `maseto-wood.jpg` usage from home; apply grayscale to the portrait.
