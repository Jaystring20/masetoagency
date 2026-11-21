## Frontend conventions

- Keep the homepage sections in the index route and use shared semantic CSS tokens and the existing Button component for controls; this preserves consistent theming and interaction behavior.
- Keep the dark, minimal look: unframed founder photography, open service layouts and CSS-only restrained transitions, with no decorative motion such as tickers; this keeps the site lightweight and puts the agency first.
- Page copy lives in typed content modules (src/content/*.ts) or top-of-file constants, so wording can change without touching layout.
- Portfolio cards live in src/content/portfolio.ts and follow the reference card structure (media, tag, title, one line, optional detail). A card naming several people or brands shows all of them in a slideshow (src/components/slideshow.tsx: crossfade, pauses on hover/focus/button, no autoplay with reduced motion). Only list work the client has agreed to show.
- Talent funnel analytics uses consent-gated direct PostHog capture with a fixed event/property allowlist (page view, booking submitted, WhatsApp continue) and an in-memory identity; prevents form contents, URLs, cookies and persistent visitor identifiers from entering tracking. WhatsApp continuation measures the handoff click, not message delivery.
- The Maseto. top bar with the Portfolio | Artists | Brands nav lives in src/components/site-header.tsx and is shared by home, /portfolio, /artists and /brands; only the current section is highlighted (nothing on home).
- Link-in-bio pages (/masetoagency for artists, /mrmaseto for brands) share src/components/link-page.tsx with config in src/content/link-pages.ts; /links redirects to /masetoagency.
- Every booking form opens WhatsApp with the details filled in, via src/lib/talent-whatsapp.ts; the main call-to-action is "Book a free call".
- Content routes share leaf-level image metadata from src/lib/share-preview.ts and a bundled public homepage capture (public/maseto-homepage-preview.jpg, 1200×630); one stable absolute image URL (built from SITE_URL in src/lib/site.ts) keeps every deployment consistent. Recapture it when the homepage hero changes.
