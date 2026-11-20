# Fix the "worked with" heading, add the Artists/Brands switch to both pages, slim down the Artists page

## 1. "Brands, artists and creators I've worked with" heading

The heading is in the page, but it uses a fade-in that isn't firing, so it stays invisible. I'll make it show straight away so you always see it above the grid.

## 2. Artists | Brands switch on every page

- The same **Maseto.** top bar and **Artists | Brands** switch from the homepage goes onto the Artists page and the Brands page.
- Whichever page you're on is highlighted: Artists on /artists, Brands on /brands. From the homepage, Artists stays highlighted by default.
- You can tap back and forth between them freely, with no need to press Back.
- The old "Back" link at the top of those pages goes; "Maseto." takes you home.

## 3. Artists page: short and simple, like your reference

New order, top to bottom:

1. **Headline**, set big and centered. Suggested: **"Your song deserves a real rollout."** (taken from your reference; I'll keep it in one spot so it's easy to change).
2. **One short line:** "Rollout plans, creative direction, content, PR, branding and influencer campaigns, online and offline, built around your release."
3. **Book my session button** (opens the form below).
4. **How it works**: the three steps, kept as they are.
5. **Book my session**: the Strategy Session, now **₦30,000**, plus the short form that opens WhatsApp with their details filled in.
6. Footer.

Removed: "Talent isn't the problem", "Staying stuck isn't free", the case studies, the "Tell us where you are" builder, the FAQ and the "Your next 90 days" closing band.

**About the video:** you're right. People arrive here after already watching a video or carousel, so a second one only slows them down. I'll **leave the video out**, so the headline leads straight to the button. If you want a spot saved for it later, say so and I'll add the dark play box from your reference under the headline.

## 4. Price change

Change every ₦50,000 to **₦30,000**: the price, the "comes off your package within 14 days" line, and the WhatsApp message people send.

## Unchanged

Homepage sections, Brands page content, black-and-white look, fonts, WhatsApp number.

## Technical details

- `src/routes/index.tsx`: drop `in-view` from the WorkedWith h2 (or make sure useReveal observes it). Pull `Header` into `src/components/site-header.tsx` and use `Link` with `activeProps` so the active state follows the route; on `/`, Artists is shown as active.
- `src/routes/artists.tsx` and `src/routes/brands.tsx` use the shared header.
- `artists.tsx`: remove the pain, proof, case-study, FocusBuilder, FAQ and closing blocks and their unused imports. Keep the analytics consent and the WhatsApp form. Price constant: ₦30,000.
- `src/lib/talent-whatsapp.ts`: message text ₦30,000. Update `src/test/talent-whatsapp.test.ts` to assert ₦30,000. If removing FocusBuilder makes the case-studies/session-focus tests obsolete, leave those files alone; they still pass on their own.
- Update the memory/business facts: session price ₦30,000.
