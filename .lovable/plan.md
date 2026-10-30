# Hero: "Make them pay attention."

## What changes
- **Small line above the headline:** BRAND STRATEGIST | TALENT MANAGER | CREATIVE CONSULTANT, in small spaced capitals, grey, so it reads as a quiet label, not a LinkedIn bio.
- **Headline (bigger, heavier):** **Make them pay attention.** The word "pay" gets a small white ₦ sign tucked beside it (like a mark, not a price), so the money meaning lands without extra words. If it looks gimmicky on screen, I'll show you a version without it.
- **Sub-line:** "End-to-end talent management and influencer-led campaigns that turn artists and brands into real demand. I run Maseto Agency and City Plug Management."
- Buttons stay the same. Page title for Google/WhatsApp previews updated to match.

```text
BRAND STRATEGIST | TALENT MANAGER | CREATIVE CONSULTANT

Make them ₦pay attention.

End-to-end talent management and influencer-led campaigns
that turn artists and brands into real demand.
I run Maseto Agency and City Plug Management.

[Book a Strategy Session ->]   Meet Toby ->
```

I'll check it on computer and phone screens.

## Technical details
- `src/routes/index.tsx`: add `HERO_ROLES` constant rendered as `label-mono` above h1; h1 bumped to `text-6xl sm:text-8xl font-extrabold`; "pay" wrapped with a superscript `₦` span (`align-super text-[0.4em]`, `aria-hidden`); update `HERO_LINE`; update head() title/og:title to "Maseto Agency | Make them pay attention".
