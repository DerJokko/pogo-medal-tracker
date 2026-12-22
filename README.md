# Pokémon GO Medal Tracker

A lightweight, mobile-friendly medal tracker for Pokémon GO. It runs entirely in the browser—there is no account connection, backend, build step, or dependency installation.

## Features

- Browse the medal catalog in Pokémon GO display order.
- Record medal progress with the counter buttons or by entering a count.
- See the current tier and progress toward the next tier.
- Mark favorite medals and filter by favorites, category, or search.
- Switch medal names, descriptions, tier labels, and interface text between English and German.
- On narrow screens, keep language, export, import, and reset in the gear settings menu while the unlock-all control stays in the top bar.
- Automatically save progress and favorites in browser `localStorage`.
- Export a JSON backup, import a save on another browser, or reset all data.
- Detect and migrate legacy local saves after confirmation; legacy-format backup files can also be imported.
- Use the responsive layout on desktop and mobile.

## Project files

- `index.html` contains the page structure and markup.
- `styles.css` contains the responsive layout and visual styles.
- `app.js` contains medal data, localization, sorting, state, and interactions.
- `favicon.png` is retained as the 1254×1254 source image, but is currently unused by the page.

## Run locally

Open `index.html` in a modern browser. For consistent storage behavior across browsers, you can also serve the folder with any static web server.

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.

GitHub Pages will provide a public URL for the site. Since the app uses browser-local storage, each browser/device has its own save; export and import a JSON backup to move progress between them.

## Add to the home screen

The page now includes a web app manifest, `apple-touch-icon` links, and PWA icon sizes. iOS, Android, and desktop browsers can therefore use the medal icon when the page is installed or saved.

**iPhone or iPad (Safari):**

1. Open the published HTTPS URL.
2. Tap **Share**.
3. Tap **Add to Home Screen**.
4. Confirm the name and tap **Add**.

Safari will normally use `apple-touch-icon.png` for the home-screen icon. Android and desktop Chromium browsers use the sizes in `manifest.webmanifest`; they may offer an **Install** button or menu option instead of a separate home-screen step.

Adding the icon is not fully automatic: the user must add or install the page. If an older home-screen icon remains cached, remove the old shortcut and add it again after the icon files have been deployed. A full-screen PWA experience is provided by the manifest, but iOS does not expose every PWA install option as Android does.

## Data and privacy

The medal list and tier targets are included in `index.html`; the site makes no network requests. Progress and favorites stay in the current browser's local storage unless you explicitly export a save. Imported save files replace the data in the current browser after confirmation.

Medal information can change as Pokémon GO is updated. The catalog order and targets were cross-checked against the community-maintained [Pokémon GO medal reference](https://github.com/lanechase34/pogotracker/blob/main/app/database/seeds/resources/medals.json), [Bulbapedia's medal overview](https://bulbapedia.bulbagarden.net/wiki/Medal_(GO)), and [Serebii's medal list](https://www.serebii.net/pokemongo/medals.shtml). Current in-game values take precedence over outdated Eurogamer or Serebii values when sources conflict.

## In-game sorting

The central `MEDAL_GAME_MASTER` table in `index.html` stores each medal's Badge enum ID, original Game-Master-derived sort value, category, and type-medal position. Core and type enum IDs were checked against the latest PokeMiners [Game Master](https://github.com/PokeMiners/game_masters).

The reconstruction uses a rank-scaled score:

- Standard and Pokédex medals: `gameMasterOrder * rankFactor`
- Type medals: `10000 + typeOrder * rankFactor`
- Rank factors: no tier `1.00`, Bronze `0.82`, Silver `0.64`, Gold `0.46`, Platinum `0.28`
- Unknown medals receive a stable fallback order and remain visible

Type medals therefore remain after all standard medals, while the original 18-type order is retained within that group. Progress changes immediately recalculate the order. The exact rank multipliers in the Silph Road community reconstruction could not be accessed directly in this environment, so the factor values are a documented reconstruction rather than a claim of a verified Niantic implementation detail.

This is an unofficial fan-made tool and is not affiliated with or endorsed by Niantic, Nintendo, or The Pokémon Company.
