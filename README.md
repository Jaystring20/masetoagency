# Maseto Agency

Portfolio and booking site for Maseto Agency: the homepage, `/artists`, `/brands` and `/links`.

Built with TanStack Start (React 19, Vite, Tailwind CSS 4, shadcn/ui). Developed directly in this repository; there is no hosted editor.

- **Live site:** https://masetoagency.vercel.app (deployed on Vercel; the public address is set in `src/lib/site.ts`)

## Local development

Requirements: [Bun](https://bun.sh) (the lockfile is `bun.lock`). Node 22+ also works with npm.

```sh
bun install        # or: npm install
bun run dev        # http://localhost:3000
```

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `bun run dev`     | Start the dev server with hot reload          |
| `bun run build`   | Production build (Nitro output in `.output/`) |
| `bun run preview` | Serve the production build locally            |
| `bun run test`    | Run the unit tests (Vitest)                   |
| `bun run lint`    | ESLint, including Prettier formatting rules   |
| `bun run format`  | Auto-format the codebase with Prettier        |

Type-check with `npx tsc --noEmit`.

## Environment variables

Copy the values you need into `.env` (already present for the PostHog project). Only `VITE_`-prefixed variables reach the browser.

| Variable               | Purpose                                                                                           |
| ---------------------- | ------------------------------------------------------------------------------------------------- |
| `VITE_POSTHOG_API_KEY` | Public PostHog project key for consent-gated booking analytics. Leave empty to disable analytics. |
| `VITE_POSTHOG_REGION`  | `eu` (default) or `us`                                                                            |

## Deployment

Hosted on Vercel: every commit to GitHub triggers a build and deploy. Nitro detects the Vercel build environment automatically. Outside Vercel, the default build target is Cloudflare Workers; set `NITRO_PRESET` to choose another target (for example `netlify` or `node-server`).

When the custom domain changes, update `SITE_URL` in `src/lib/site.ts`. Canonical links, Open Graph tags and share images all use it.

## Project layout

- `src/routes/`: one file per page (file-based routing; see `src/routes/README.md`)
- `src/content/`: editable copy for the brands page, links page and "worked with" band
- `src/lib/`: talent booking, analytics, session-focus and share-preview logic, with unit tests in `src/test/`
- `docs/plans/`: the planning notes behind earlier changes
- `AGENTS.md`: conventions for contributors and AI coding agents
