# KingKit

A playful browser-based quiz game with Classic, Brain Rush, and Survival modes; simulated practice bots; and unlockable cosmetics.

## Play

Open [KingKit](https://corjack21.github.io/brainrush-quiz/) after the GitHub Pages deployment finishes.

Signed-in account balances and crate credits are stored in Supabase; cosmetic unlocks and unsigned play are saved in the current browser. The practice bots are simulated and do not connect to other players.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server.

## Secure account backend

The Supabase sign-in UI and owner-command backend are included. Finish the project setup in [the setup guide](supabase/SETUP.md); never place a service-role key or owner email allowlist in the public site.
