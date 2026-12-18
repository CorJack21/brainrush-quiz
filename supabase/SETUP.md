# KingKit account and owner-tools setup

The current KingKit game is static and saves game progress in each browser. This scaffold adds the server-side foundation for verified accounts and owner commands. It does not activate account sign-in or sync local game progress until a Supabase project is configured and the account UI is connected.

## Create and configure a Supabase project

1. Create a Supabase project and enable email/password sign-in. Require email confirmation.
2. In the Supabase SQL Editor, run `migrations/20261218000000_owner_tools.sql`.
3. Install the Supabase CLI, run `supabase login`, then link this folder to your project with `supabase link --project-ref YOUR_PROJECT_REF`.
4. Set the function secrets from a trusted terminal. Keep the owner email list out of GitHub and source files:

   ```sh
   supabase secrets set KINGKIT_OWNER_EMAILS="owner-one@example.com,owner-two@example.com" KINGKIT_SITE_ORIGIN="https://corjack21.github.io"
   ```

   Replace the example addresses with the owner addresses you supplied. The function only grants owner access after Supabase confirms the email address.

5. Deploy the function:

   ```sh
   supabase functions deploy owner-command
   ```

Supabase provides `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions. Never put the service-role key in the site, GitHub Pages, or a browser-visible config file.

## Owner command API

Send a `POST` to `/functions/v1/owner-command` with the signed-in user's access token:

```json
{ "action": "status" }
```

Only verified emails in the server-side `KINGKIT_OWNER_EMAILS` secret can run commands:

- `give coins 500` adds coins to the signed-in owner's profile.
- `give coins 500 to playername` grants coins to a username.
- `give loot box to playername` adds one crate credit to a username.
- `free loot boxes` enables free crate openings for verified owner accounts.

The SQL migration enables row-level security, prevents browser clients from editing balances or crate credits, and restricts grant functions to the service role. Keep account and game-state changes behind authenticated server functions when wiring up the front end.

## Next connection step

After the project is configured, connect the KingKit sign-in UI to Supabase Auth and load balances and crate credits from `profiles`. The project URL and publishable/anon key can be used by the browser; the service-role key and owner email list must remain server-side.
