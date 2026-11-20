# Homepage: simpler nav, text logo, new hero, "What I do" with Artists first

## Top bar

- Logo: remove the aperture icon and "MASETO AGENCY". Replace with the word **Maseto.** in bold white type, like your reference (the dot stays white, no gold).
- Menu: remove "How it works" and "Links". What's left is a two-option switch, **Artists | Brands**, with Artists selected by default. Clicking either one opens that page (/artists or /brands), and the current page shows as selected.
- The "Book a session" button stays on the right. The phone menu shows the same two options.

## Opening section

- Remove "MASETO AGENCY" and "Where ideas and brands come to life."
- New headline: **"I help brands and artists get talked about."** You said you're not keen on it, so it lives in one place and is easy to swap when you have better wording.
- New line under it: **"Brand strategist, talent manager and creative consultant in Lagos. I run Maseto Agency and City Plug Management."**
- Buttons stay as they are (Book a Strategy Session, Meet Toby).

## New "What I do" section (replaces the two long service lists)

- Small heading: WHAT I DO.
- A switch, **For Artists | For Brands**, open on **For Artists** when the page loads.
  - For Artists: "Rollouts that make songs move" plus the reference text, then "See the artist offer →" to /artists.
  - For Brands: "Influencer & UGC marketing" plus the reference text, then "See the brand offer →" to /brands.
- On phones both show stacked, Artists first, then Brands, with the same divider as in the reference.

## Footer

- Keeps "All links" (/links) as the only way to the Links page; that's also the address for the Instagram bio.

## Unchanged

Black background, Toby's About section and photo, the three steps, the contact form and wood photo, all other pages.

## Technical details

- `src/routes/index.tsx`: drop `mark` import; header nav becomes a segmented `Link` pair to `/artists` and `/brands`; replace the two `Offer` blocks and their link rows with a `WhatIDo` component (`useState<'artists'|'brands'>('artists')`, role="tablist"); new hero copy constants.
- Apply the same header to `/artists` and `/brands` only if they share it (they currently use their own back link; left as is).
