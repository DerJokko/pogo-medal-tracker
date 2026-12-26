# Pokémon GO Medal Tracker

A static, browser-based tracker for Pokémon GO medals. Track medal progress and favorites, view rank progress, and back up or move your save. The site does not connect to a Pokémon GO account and requires no build step or dependencies.

The start page also provides a Pokédex with all Pokémon species currently listed by PokéAPI, grouped by generation and sorted by National Pokédex number. Use Check mode to mark species as registered; outside that mode, select a species for evolution, habitat, and classification details. Pokédex progress has its own local save, import, and export and does not affect medal progress or backups.

[VISIT WEBPAGE](https://derjokko.github.io/pogo-medal-tracker/)

## Features

- Start page to choose between Medal Tracker and Pokédex.
- Pokédex with four cards per row, generation/region sections, silhouette-style unchecked sprites, a lock-indicated check mode with bulk check/uncheck for visible Pokémon, favorites marked in Pokémon details and filterable in the list, search by localized name or exact Pokédex number, filters for all, missing, or registered Pokémon, a sticky per-region progress indicator while scrolling, and a clickable regional progress overview. Pokédex export, import, and reset actions stay in the shared header or its mobile settings menu.
- Pokédex details use PokéAPI evolution chains and species classifications, a local snapshot of the [Pokémon GO Wiki wild-availability category](https://pokemongo.fandom.com/wiki/Category:Pok%C3%A9mon_available_in_wild), supplied spawn-type categories, and curated regional notes for the species and forms listed in `data/pokemon-go-locations.js`. These categories do not guarantee current availability; regional notes may change with events or game updates.
- Independent Pokédex autosave and JSON import/export.
- Catalog of 72 standard, Pokédex, battle, and type medals with Bronze, Silver, Gold, and Platinum targets.
- Edit progress with the counter, direct number entry, or an optionally unlocked slider.
- See current medal ranks, progress, collection totals, and favorites; medal names use the color of their current rank.
- Search medals and filter by category or favorites.
- Switch the interface, medal names, and descriptions between English and German.
- Automatically save progress and favorites in this browser.
- Export a JSON backup, import a backup, or reset the local collection.
- Detect old save formats. On launch, confirm to migrate a legacy local save; legacy backup files are also recognized and can be imported.
- Responsive layout, settings popover on narrow screens, and home-screen icons for supported browsers.

## Project files

- `index.html` — page structure, metadata, and links to the assets.
- `styles.css` — responsive layout and visual styling.
- `app.js` — medal targets, Game Master badge identifiers, translations, sorting, storage, and interactions.
- `pokedex.js` — Pokédex display, check mode, details, and independent save/import/export.
- `data/pokedex.js` — bundled species and evolution data fetched from PokéAPI; refresh it when PokéAPI adds species. Sprites load from the PokéAPI sprite repository.
- `data/pokemon-go-spawn-types.js` — supplied spawn-type categories mapped to National Pokédex numbers.
- `data/pokemon-go-locations.js` — curated regional spawn, form, egg, raid, and postcard notes.
- `data/pokemon-go-wild.js` — species in the linked Pokémon GO Wiki wild-availability category snapshot.
- `img/medals/` — medal artwork; each medal uses its stable ID and rank suffix (for example, `1-jogger_bronze.png`), with `_shadow` used before Bronze is reached. Alternate Fisher and Rail Staff artwork is retained as `_alternate_<rank>` files and is not used by the tracker.
- `manifest.webmanifest` — install metadata and Android/Chromium app icons.
- `pokedex.png` — icon for the Pokédex tool on the start page.
- `apple-touch-icon.png`, `icon-192.png`, and `icon-512.png` — icons referenced by the page or manifest.
- `favicon.png` — 1254×1254 source image retained in the repository; the page does not load it directly.

## Run and publish

For basic use, open `index.html` in a modern browser. Pokémon data and the app work locally; Pokédex sprites are loaded from the PokéAPI sprite repository and require an internet connection. To test install behavior and home-screen support, serve the folder over HTTPS or `localhost`; browsers generally require a secure context for installation.

To publish with GitHub Pages:

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save.
4. Open the published HTTPS URL on the device.

## Add to a home screen

Adding is a user action; the icon is not added automatically. On iPhone or iPad, open the published site in Safari, tap **Share → Add to Home Screen**, review the name, and tap **Add**. iOS uses the `apple-touch-icon.png` image. On Android or desktop Chromium, use the browser's **Install** or **Add to Home screen** option; those browsers use the icons in `manifest.webmanifest`.

Browsers may cache an old icon. If it does not update after deployment, remove the existing home-screen shortcut and add it again.

## Saves and privacy

Medal progress/favorites and Pokédex progress use separate `localStorage` keys and separate backup formats; importing or resetting one tool does not change the other. Neither is synced between devices or sent to a server. Use the corresponding tool's **Export** and **Import** actions to move a backup. Import replaces that tool's current collection after confirmation. The language preference is stored separately from progress.

When an old local save is detected, the app asks before converting its medal IDs. It removes the old entries only after the updated save has been written successfully. If the prompt is declined, the old save is left intact. Legacy-format backup files show a conversion prompt and can be imported into the current format.

## Medal data and sorting

Medal names, activities, and tier targets are maintained in `app.js`. The `MEDAL_GAME_MASTER` table associates the catalog medals with their Game Master badge enum identifiers and order metadata. The enum identifiers were cross-checked against the community-maintained [PokeMiners Game Master data](https://github.com/PokeMiners/game_masters).

German medal names and task descriptions are aligned with the German [PokéWiki medal list](https://pokewiki.de/Medaillen_(Pok%C3%A9mon_GO)). English medal names and task terminology are cross-checked against the [PogoTracker medal data](https://github.com/lanechase34/pogotracker) and [Serebii medal list](https://www.serebii.net/pokemongo/medals.shtml). English Game Master names remain the stable catalog keys; display-only localization handles spelling differences such as “Fairy Tale Girl.” Tracker descriptions are concise summaries, not guaranteed verbatim copies of the in-game text. These references are community-maintained rather than official Niantic localization sources, so newly added or changed wording may need further confirmation.

The tracker displays all non-type medals first, then all type medals. Within each group, it sorts by current rank descending: Platinum, Gold, Silver, Bronze, then no rank. Medals at the same rank follow their Game Master order; type medals retain their original type order. Progress changes immediately recalculate this order. Unknown medals receive a fallback order so they remain visible.

The medal ordering is based on Game Master metadata, but may not reproduce every detail of Niantic's client sorting. Medal requirements can change; compare updates with the [PokeMiners Game Master](https://github.com/PokeMiners/game_masters), [Bulbapedia medal overview](https://bulbapedia.bulbagarden.net/wiki/Medal_(GO)), and [Serebii medal list](https://www.serebii.net/pokemongo/medals.shtml).

This is an unofficial fan-made tool and is not affiliated with or endorsed by Niantic, Nintendo, or The Pokémon Company.
