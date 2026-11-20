# Session focus builder (no AI, runs anywhere)

## What the talent sees

On the talent page, a short "Plan your session" step sits just before the booking form:

1. **Your goals** — pick up to 3 (e.g. grow my audience, land paid bookings, release music properly, get brand deals, build a team, go full-time).
2. **What's in the way** — pick the challenges that apply (e.g. no clear plan, inconsistent income, no manager or team, bookings come by luck, weak online presence, unfair deals/contracts, no time to create, unsure of pricing).
3. **In your own words** — an optional short note.
4. Press **Build my session focus** and instantly see a personal summary:
   - Your top priority (the challenge blocking the most goals)
   - 2–3 focus areas for the session, each with one line on what we'll work through
   - What to bring (links, recent numbers, contracts)
   - Your note, quoted back
5. **Book this session on WhatsApp** — the summary is added to the existing pre-filled WhatsApp message, alongside name, talent type and links.

Nothing is stored or sent anywhere except the WhatsApp message the talent chooses to send.

## How it works (why it's sustainable)

- Built-in logic only: no AI provider, no keys, no running cost, works the same on Lovable, Vercel or any host, and even offline in the browser.
- Each goal and challenge carries your written guidance; a simple scoring step ranks which challenges affect the chosen goals most, adjusted slightly by talent type (e.g. musicians get release guidance, creators get brand-deal guidance).
- All wording lives in one editable content file, so you can rewrite the advice without touching anything else. I'll write a first draft in Maseto's voice for you to review.

## Technical details

- New `src/lib/session-focus.ts`: typed goals/challenges catalog with guidance copy, pure `buildSessionFocus({ type, goals, challenges, note })` returning `{ priority, focusAreas, bring, note }`; zod limits (max 3 goals, ≥1 challenge, note ≤ 500 chars).
- `src/lib/talent-whatsapp.ts`: `buildTalentWhatsAppUrl` accepts an optional focus summary and appends a compact "Session focus" block; message length kept within safe URL size.
- `src/routes/talent.tsx`: new section before `#apply` using existing tokens, Button component and reveal; selection chips as accessible toggle buttons; summary shared into the form state.
- Tests in `src/test/session-focus.test.ts`: priority picks the challenge linked to most goals; max 3 goals enforced; talent type changes the guidance; WhatsApp message includes the focus block. Existing WhatsApp tests kept passing.
- Record the "no external AI, pure client logic" rule in AGENTS.md.
