# Hero: "Make them pay attention."

## What changes

- **Headline (bigger, heavier):** **Make them pay attention.** A small white ₦ sign sits beside "pay" (like a mark, not a price), so the money meaning lands without extra words. If it looks gimmicky, I'll show you a version without it.
- **Sub-line:** "End-to-end talent management and influencer-led campaigns that turn artists and brands into real demand. I run Maseto Agency and City Plug Management."
- **About section:** BRAND STRATEGIST | TALENT MANAGER | CREATIVE CONSULTANT goes directly under "Hi, I'm Toby." in small spaced grey capitals.
- Buttons stay the same. Page title for Google/WhatsApp previews updated to match.

```text
HERO
Make them ₦pay attention.
End-to-end talent management and influencer-led campaigns
that turn artists and brands into real demand.
[Book a Strategy Session ->]   Meet Toby ->

ABOUT
Hi, I'm Toby.
BRAND STRATEGIST | TALENT MANAGER | CREATIVE CONSULTANT
I've been a musician since I was four...
```

I'll check it on computer and phone screens.

## Technical details

- `src/routes/index.tsx`: h1 to `text-6xl sm:text-8xl font-extrabold`; "pay" preceded by superscript `₦` span (`aria-hidden`); update `HERO_LINE`; add roles `label-mono` line under About h2; head() title/og:title "Maseto Agency | Make them pay attention".
