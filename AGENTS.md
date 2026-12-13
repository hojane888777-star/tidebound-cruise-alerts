# Project rules

- Lovable Cloud is used for sign-in only (built-in auth users). Never add tables, migrations, RPCs or `supabase.from(...)` data queries, a `profiles` table included: app data will live on AWS (DynamoDB behind Lambdas) in later milestones, and a second data store would diverge from it.
- Browser code uses only the publishable backend key; a service-role key never appears in client code, commits or prompts.
- React component files are `PascalCase.tsx` (e.g. `FeatureCard.tsx`), shadcn files in `src/components/ui/` and route files excepted; hooks and utils keep camelCase (`useAuthSession.ts`). Why: one convention keeps components findable.
- No real-looking personal data in code, placeholders or tests: use `cruiser@example.com` / `Test Cruiser`. Why: the repo is shared publicly and git history is permanent.
- The app is dark-only: `:root` and `.dark` share one palette in `src/styles.css`.
- Sign-in lives at `/auth`, sign-up at `/signup`, both rendering `AuthForm`; signed-in pages live under `src/routes/_authenticated/`.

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
