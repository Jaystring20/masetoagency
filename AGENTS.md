<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Frontend conventions
- Keep the portfolio sections in the index route and use shared semantic CSS tokens and the existing Button component for controls; this preserves consistent theming and interaction behavior.
- Use unframed founder photography, open service layouts and CSS-only restrained transitions; this keeps the portfolio lightweight and avoids decorative UI taking precedence over the agency.
- Keep talent case studies in a typed content module with independent story, outcome, photo and quote publication checks; this prevents unapproved media or unverified real results from rendering.
- Talent session focus is pure client-side rule logic in src/lib/session-focus.ts (no external AI); keeps it free, portable across hosts.
- Talent funnel analytics uses consent-gated direct PostHog capture with a fixed event/property allowlist and an in-memory identity; prevents form contents, URLs, cookies and persistent visitor identifiers from entering tracking. WhatsApp continuation measures the handoff click, not message delivery.
- The Maseto. top bar with the Artists | Brands switch lives in src/components/site-header.tsx and is shared by home, /artists and /brands; keeps navigation identical and the active page highlighted from the route.
- Content routes share leaf-level image metadata from src/lib/share-preview.ts and a bundled public homepage capture; one stable absolute image URL keeps Lovable and external deployments consistent without root-level image overrides.
