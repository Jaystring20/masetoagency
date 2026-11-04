# Maseto Agency

Portfolio and booking site for Maseto Agency: the homepage, `/artists`, `/brands` and `/links`.

Built with TanStack Start (React 19, Vite, Tailwind CSS 4, shadcn/ui). Developed directly in this repository; there is no hosted editor.

- **Live site:** https://masetoagency.lovable.app (the public address is set in `src/lib/site.ts`)

## Local development

Requirements: [Bun](https://bun.sh) (the lockfile is `bun.lock`). Node 22+ also works with npm.

```sh
bun install        # or: npm install
bun run dev        # http://localhost:3000
```

## Scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Start the dev server with hot reload |
| `bun run build` | Production build (Nitro output in `.output/`) |
| `bun run preview` | Serve the production build locally |
| `bun run test` | Run the unit tests (Vitest) |
| `bun run lint` | ESLint, including Prettier formatting rules |
| `bun run format` | Auto-format the codebase with Prettier |

Type-check with `npx tsc --noEmit`.

## Environment variables

Copy the values you need into `.env` (already present for the PostHog project). Only `VITE_`-prefixed variables reach the browser.

| Variable | Purpose |
| --- | --- |
| `VITE_POSTHOG_API_KEY` | Public PostHog project key for consent-gated booking analytics. Leave empty to disable analytics. |
| `VITE_POSTHOG_REGION` | `eu` (default) or `us` |

## Deployment

The default build target is Cloudflare Workers (`cloudflare-module` preset). To deploy elsewhere, set `NITRO_PRESET` at build time, for example `vercel`, `netlify` or `node-server`, then deploy the output per that host's documentation.

When the custom domain changes, update `SITE_URL` in `src/lib/site.ts`. Canonical links, Open Graph tags and share images all use it.

## Project layout

- `src/routes/`: one file per page (file-based routing; see `src/routes/README.md`)
- `src/content/`: editable copy for the brands page, links page and "worked with" band
- `src/lib/`: talent booking, analytics, session-focus and share-preview logic, with unit tests in `src/test/`
- `docs/plans/`: the planning notes behind earlier changes
- `AGENTS.md`: conventions for contributors and AI coding agents
