<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Kwela investor page
- All figures, dates, links, copy lists and the Offer `stage` live in `src/config/offer.ts`; components never hard-code them. Why: one place to edit, and the stage switch reorders the page.
- A `null` value in that config renders a visible "To be confirmed" / "Coming soon" tag, never a dead link. Why: the brief forbids invented facts.
- `src/components/site/*` reproduces Quest's existing header, banner and footer; Kwela content lives in `src/components/kwela/*` as self-contained semantic sections. Why: the page will be ported into Quest's WordPress theme.
- Calculator maths is plain TypeScript in `src/lib/calculator.ts` (no library), covered by `src/test/calculator.test.ts`.
