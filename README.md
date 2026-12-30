# Xgo Music v2 — Spotify Library Player

**Version: 1.0.0** • **Price: A$20/month subscription • **By Joel Garland — Xgo AI**

## What it is

A Spotify-style music player that plays **your real Spotify library** — not made-up tracks, not demo tones.

Open `player.html` in a browser, connect your own Spotify account, and it shows and plays your real:

- **Tracks** — Liked Songs and any track you search for
- **Albums** — your saved albums
- **Artists** — artists you follow
- **Playlists** — your playlists, including Late Night House
- **Podcasts** — shows you follow
- **Episodes** — your saved episodes
- **Audiobooks** — search Spotify's audiobook catalogue (there is no saved-audiobooks list in the Spotify Web API, so audiobooks are found by search)
- **Shows** — podcast shows

With real cover art, real titles, real creators, and real playback on your active Spotify device.

## Spotify-style layout

Dark background, left sidebar (Home, Search, Your Library), main content with playlists / albums / artists / podcasts, and a bottom player bar with play / pause, next / previous, progress / seek, volume, shuffle, repeat, queue, like, and device picker. Xgo Music name with Aussie green / gold accents. It is not Spotify, and uses no Spotify logo or trademark.

## How to use — 5 minutes

1. **Spotify app (free):** go to developer.spotify.com/dashboard, create an app, copy its Client ID, and add this page's URL as a Redirect URI.
2. **Open `player.html`** in a browser.
3. **Connect / Settings → paste your Client ID → Connect with Spotify** and sign in. Or paste a short-lived access token from the Spotify Web API Console for testing.
4. **Open Spotify on your phone first** (for Joel: Galaxy A17 5G, SM-A176B) so there is an active device, then pick it in the device picker.
5. Browse Home, Search (all types), or Your Library (filter by Playlists / Tracks / Albums / Artists / Podcasts / Episodes / Audiobooks / Shows), and press Play.

Until you connect, the player shows a clearly labelled snapshot of Joel's real Spotify library from 10 Dec 2026 (account Moelzy101) — Late Night House, DJ, Melodic Techno 2026 TOP 30, Headroom Selects, ADHD Dopamine House Music, Moelzy101, Liked Songs, Your Episodes, 3 saved albums, 6 top artists, The Human Experience Podcast. Live data replaces the snapshot on connect.

## What is real

- Real Spotify catalogue, real cover art, real search results — via the Spotify Web API (`https://api.spotify.com/v1`).
- Real playback — play, pause, next, previous, seek, volume, shuffle, repeat, queue, like — sent to Spotify, played on your active Spotify device.
- Real library — playlists, tracks, albums, artists, podcasts, episodes, shows, fetched live from your account.

## Honest limits

- This player is a **front end for Spotify**. It does not include any music, podcast, episode or audiobook files, it does not download audio, and it does not copy any copyrighted audio.
- You need your own Spotify account. Full playback needs **Spotify Premium** and an **active Spotify device** — open Spotify on your phone or computer first. Without an active device, Spotify will not start playback.
- It needs your own Spotify app Client ID (free). Your token is stored only in your browser's local storage; no token or key is included in this product.
- Audiobooks: the Spotify Web API has no "saved audiobooks" list endpoint, so saved audiobooks cannot be listed — search for them instead.
- Xgo Music is not Spotify, is not affiliated with or endorsed by Spotify, and does not replace Spotify. It does not beat Spotify on catalogue, scale or streaming quality — it plays Spotify's catalogue, through Spotify.
- No sales, income or results are guaranteed.

## Settings, help, privacy & offline mode

- **Settings:** Connect / Settings in the app, or `config.example.json`. Change the Client ID and defaults there — no code editing needed for everyday changes.
- **Help:** this README, plus the in-app Connect / Settings screen.
- **Privacy:** see `PRIVACY.md`. Your Spotify token stays in your browser only. Nothing is sent anywhere except to Spotify's own API when you use it.
- **Offline mode:** the player layout loads offline, but music, search and library need an internet connection to Spotify. There is no offline music in this product.

## Files

- `player.html` — the whole player, single file
- `README.md` — this file
- `config.example.json` — Spotify Client ID / redirect placeholders, empty, no real keys
- `PRIVACY.md` — privacy notes
- `GEMINI.md` — Gemini API notes (optional, for a future assistant feature)

Also included in this package: `.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODEOWNERS` · `CODE_OF_CONDUCT.md` · `CONTRIBUTING.md` · `LICENSE` · `SECURITY.md` · `SUPPORT.md` · `index.html` · `test.js` — support, privacy, security, licence and GitHub permission files where shown. Ask first / pull request only / only moelzy merges; never send passwords, card details or codes.

## Future-proofing

- HTML with no external requests except the Spotify Web API (`api.spotify.com`, `accounts.spotify.com`) and Spotify cover-art images returned by that API.
- Version in this README and in `player.html`.
- No deprecated APIs. Spotify API changes are Spotify's — check the Spotify Web API docs if a call changes.


## New specifications v1000.0 (28 Dec 2026)
- Phone-first responsive, dark terminal professional, left-hand scrolling icon rail, every button works.
- Honest demo/starter limits stated in-app; local/offline-first and privacy where relevant.
- How to use: open the main HTML file, use the left rail to jump to top / specifications / limits, follow the in-app steps.
- Guide picture (`guide.png`) and promo video (`promo.mp4`) live in the GitHub package where published.
- © Joel Garland / Xgo — All Rights Reserved. Ask first before coding: open an issue, pull request only, at least 1 approval, moelzy merges.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.


## Testing

With Node.js installed, run `node test.js` from this package folder. All checks should pass before any change is merged. Changes are ask-first and pull-request only, and only moelzy merges.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Music uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: A Spotify-style music player that plays your real Spotify library — not made-up tracks, not demo tones.
