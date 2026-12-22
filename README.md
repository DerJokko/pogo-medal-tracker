# Pokémon GO Medal Tracker

A lightweight, mobile-friendly medal tracker for Pokémon GO. It runs entirely in the browser—there is no account connection, backend, build step, or dependency installation.

## Features

- Browse the medal catalog in Pokémon GO display order.
- Record medal progress with the counter buttons or by entering a count.
- See the current tier and progress toward the next tier.
- Mark favorite medals and filter by favorites, category, or search.
- Switch medal names, descriptions, tier labels, and interface text between English and German.
- Automatically save progress and favorites in browser `localStorage`.
- Export a JSON backup, import a save on another browser, or reset all data.
- Use the responsive layout on desktop and mobile.

## Run locally

Open `index.html` in a modern browser. For consistent storage behavior across browsers, you can also serve the folder with any static web server.

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.

GitHub Pages will provide a public URL for the site. Since the app uses browser-local storage, each browser/device has its own save; export and import a JSON backup to move progress between them.

## Data and privacy

The medal list and tier targets are included in `index.html`; the site makes no network requests. Progress and favorites stay in the current browser's local storage unless you explicitly export a save. Imported save files replace the data in the current browser after confirmation.

Medal information can change as Pokémon GO is updated. The catalog order and targets were cross-checked against the community-maintained [Pokémon GO medal reference](https://github.com/lanechase34/pogotracker/blob/main/app/database/seeds/resources/medals.json), [Bulbapedia's medal overview](https://bulbapedia.bulbagarden.net/wiki/Medal_(GO)), and [Serebii's medal list](https://www.serebii.net/pokemongo/medals.shtml). Current in-game values take precedence over outdated Eurogamer or Serebii values when sources conflict.

This is an unofficial fan-made tool and is not affiliated with or endorsed by Niantic, Nintendo, or The Pokémon Company.
