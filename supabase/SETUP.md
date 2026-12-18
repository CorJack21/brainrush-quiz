# KingKit account and owner-tools setup

The sign-in UI uses the project's public publishable key from `supabase-config.js`. Owner access is verified by the Edge Function against the private `KINGKIT_OWNER_EMAILS` secret; the service-role key never goes into the website.

## Create and configure a Supabase project

1. In Supabase **Authentication → URL Configuration**, set the Site URL to `https://corjack21.github.io/brainrush-quiz/` and allow `https://corjack21.github.io/brainrush-quiz/**` as a redirect URL.
2. In **Authentication → Providers**, enable email/password sign-in and require email confirmation.
3. Install the Supabase CLI, run `supabase login`, then link this folder to your project with `supabase link --project-ref zuencgflmqzhlhsqwcmm`.
4. Apply the migrations in order. With the Supabase CLI, run `supabase db push`; in the SQL Editor, run `migrations/20261218000000_owner_tools.sql`, then `migrations/20261219000000_owner_economy.sql`.
5. Set the function secrets from a trusted terminal. Enter the two owner emails you specified in the private secret, not in this public repository:

   ```sh
   supabase secrets set KINGKIT_OWNER_EMAILS="first-owner-email,second-owner-email" KINGKIT_SITE_ORIGIN="https://corjack21.github.io"
   ```

6. Deploy the function:

   ```sh
   supabase functions deploy owner-command
   ```

Supabase provides `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions. Never put the service-role key in the site, GitHub Pages, or a browser-visible config file.

The site now includes email/password registration and sign-in, loads account balances and crate credits, and shows the owner console only after the Edge Function confirms a verified owner email. Purchases, game-coin rewards, and crate-credit redemption for signed-in accounts are stored through protected database functions. Unsigned play remains browser-local.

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

The SQL migration enables row-level security, prevents browser clients from editing balances or crate credits, and restricts admin grant functions to the service role. Signed-in quiz rewards have a 1,000-coin daily database limit.
