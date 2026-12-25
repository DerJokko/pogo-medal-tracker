"use strict";

(() => {
  const home = document.getElementById("tool-home");
  const medalTool = document.getElementById("medal-tool");
  const pokedexTool = document.getElementById("pokedex-tool");
  const homeButton = document.getElementById("tool-home-button");
  const settingsPopover = document.getElementById("settings-popover");
  const settingsToggle = document.getElementById("settings-toggle");
  const regionsFrame = document.getElementById("pokedex-frame");
  let regionsElement = null;
  let regionsFrameWindow = null;
  let initializedFrameDocument = null;
  const toolbarElement = document.querySelector(".pokedex-toolbar");
  const currentRegionElement = document.getElementById("pokedex-current-region");
  const regionProgressElement = document.getElementById("pokedex-region-progress");
  const checkModeButton = document.getElementById("pokedex-check-mode");
  const checkAllButton = document.getElementById("pokedex-check-all");
  const searchInput = document.getElementById("pokedex-search");
  const progressFilterMenu = document.getElementById("pokedex-filter-menu");
  const progressFilterCurrent = document.getElementById("pokedex-filter-current");
  const favoritesFilter = document.getElementById("pokedex-favorites-filter");
  const evolvedFilter = document.getElementById("pokedex-filter-evolved");
  const baseFilter = document.getElementById("pokedex-filter-base");
  const regionalFilter = document.getElementById("pokedex-filter-regional");
  const wildFilter = document.getElementById("pokedex-filter-wild");
  const resultsElement = document.getElementById("pokedex-results");
  const countElement = document.getElementById("pokedex-count");
  const progressOpenButton = document.getElementById("pokedex-progress-open");
  const progressDialog = document.getElementById("pokedex-progress-dialog");
  const regionSummaryElement = document.getElementById("pokedex-region-summary");
  const dialog = document.getElementById("pokemon-dialog");
  const dialogContent = document.getElementById("pokemon-dialog-content");
  const previousPokemonButton = document.getElementById("pokemon-previous");
  const nextPokemonButton = document.getElementById("pokemon-next");
  const toast = document.getElementById("pokedex-toast");
  const storageKey = "pokemon-go-pokedex-v1";
  const pokemon = window.POKEDEX_DATA || [];
  const pokemonByName = new Map(pokemon.map((entry) => [entry.name, entry]));
  const pokemonById = new Map(pokemon.map((entry) => [entry.id, entry]));
  const evolutionFamilyById = new Map();
  const evolutionNeighbors = new Map(pokemon.map((entry) => [entry.id, new Set()]));
  for (const entry of pokemon) {
    const parent = pokemonByName.get(entry.evolvesFrom);
    if (!parent) continue;
    evolutionNeighbors.get(entry.id).add(parent.id);
    evolutionNeighbors.get(parent.id).add(entry.id);
  }
  for (const entry of pokemon) {
    const family = new Set([entry.id]);
    const pending = [entry.id];
    while (pending.length) {
      const currentId = pending.pop();
      for (const neighborId of evolutionNeighbors.get(currentId) || []) {
        if (family.has(neighborId)) continue;
        family.add(neighborId);
        pending.push(neighborId);
      }
    }
    evolutionFamilyById.set(entry.id, [...family]
      .map((id) => pokemonById.get(id))
      .filter(Boolean)
      .sort((left, right) => left.id - right.id));
  }
  const spawnTypes = window.POKEMON_GO_SPAWN_TYPES || {};
  const locationNotes = window.POKEMON_GO_LOCATION_NOTES || {};
  const wildSpeciesData = window.POKEMON_GO_WILD_SPECIES;
  const wildSnapshotLoaded = Array.isArray(wildSpeciesData) && wildSpeciesData.length > 0;
  const wildSpecies = new Set(wildSnapshotLoaded ? wildSpeciesData : []);
  const regionNames = {
    en: { 1: "Kanto", 2: "Johto", 3: "Hoenn", 4: "Sinnoh", 5: "Unova", 6: "Kalos", 7: "Alola", 8: "Galar", 9: "Hisui", 10: "Paldea", 11: "Unknown" },
    de: { 1: "Kanto", 2: "Johto", 3: "Hoenn", 4: "Sinnoh", 5: "Einall", 6: "Kalos", 7: "Alola", 8: "Galar", 9: "Hisui", 10: "Paldea", 11: "Unbekannt" }
  };
  const pokemonByRegion = new Map();
  for (const entry of pokemon) {
    if (!pokemonByRegion.has(entry.regionOrder)) pokemonByRegion.set(entry.regionOrder, []);
    pokemonByRegion.get(entry.regionOrder).push(entry);
  }
  const locationTypeNames = {
    en: {
      "regional-wild": "Regional wild spawn",
      "regional-form": "Regional form",
      "regional-evolution": "Regional evolution",
      "regional-egg": "Regional egg",
      "regional-raid": "Regional raid boss",
      "regional-raid-wild": "Regional raid boss and rare wild spawn",
      postcards: "Postcard encounters",
      "form-change": "Regional form change",
      "regional-event-wild": "Regional wild spawn during an event"
    },
    de: {
      "regional-wild": "Regionaler Wildspawn",
      "regional-form": "Regionale Form",
      "regional-evolution": "Regionale Entwicklung",
      "regional-egg": "Regionales Ei",
      "regional-raid": "Regionaler Raid-Boss",
      "regional-raid-wild": "Regionaler Raid-Boss und seltener Wildspawn",
      postcards: "Postkarten-Begegnungen",
      "form-change": "Regionale Formänderung",
      "regional-event-wild": "Regionaler Wildspawn während eines Events"
    }
  };
  const strings = {
    en: {
      title: "Pokédex — Pokémon GO Tools", eyebrow: "Pokémon collection", pageTitle: "Pokédex",
      subtitle: "Discover Pokémon in National Pokédex order.", homeTitle: "Choose your tool",
      homeSubtitle: "Your collections stay saved locally on this device.",
      medalDescription: "Track your Pokémon GO medal progress", pokedexDescription: "Browse Pokémon by region and check them off",
      homeLabel: "Tools", exportLabel: "⇧ Export", importLabel: "⇩ Import", resetLabel: "↺ Reset",
      filterMenuLabel: "Filters",
      searchLabel: "Search Pokémon", searchPlaceholder: "Pokémon name or number (e.g. Pikachu or 25)",
      filterLabel: "Filter by progress", filterAll: "All Pokémon", filterMissing: "Missing", filterCaught: "Complete",
      favoritesLabel: "Favorites", addFavorite: "Add to favorites", removeFavorite: "Remove from favorites",
      evolutionFilterLabel: "Evolution", evolvedFilterLabel: "Can originate from evolution",
      baseFilterLabel: "Does not originate from evolution",
      categoryFilterLabel: "Availability", regionalFilterLabel: "Regional Pokémon", wildFilterLabel: "Wild-spawn Pokémon",
      filterCount: "{count} {countLabel}", filterCountLabelSingular: "Filter", filterCountLabelPlural: "Filters",
      regionProgress: "{caught} / {total} caught",
      countLabel: "Registered · by region", countAriaLabel: "View registered Pokémon by region",
      regionOverviewTitle: "Pokédex progress by region", regionOverviewDescription: "Registered Pokémon in each region.",
      regionSummaryProgress: "{caught} / {total} registered",
      results: "Showing {shown} of {total} Pokémon", noResults: "No Pokémon found. Try another name or Pokédex number.",
      caught: "Registered", checkStart: "Start check mode", checkStop: "Exit check mode",
      checkAll: "Check all visible", uncheckAll: "Uncheck all visible",
      checkAllConfirm: "Mark all visible Pokémon as caught?",
      uncheckAllConfirm: "Remove caught status from all visible Pokémon?",
      hintOn: "Tap Pokémon or use the button to mark all visible Pokémon.",
      hintOff: "Select a Pokémon to view its PokéAPI information.",
      base: "Base form (no previous evolution listed)", evolvesFrom: "Evolves from",
      evolution: "Evolution", habitat: "PokéAPI habitat", classification: "Classification",
      evolutionFamily: "Evolution family", familyProgress: "{caught} / {total} registered",
      familyRegistered: "Registered", familyMissing: "Not registered",
      markRegistered: "Mark as registered", removeRegistered: "Remove registered status",
      viewPokemon: "View information for",
      pokemonNavigation: "Pokémon navigation",
      previousPokemon: "Previous Pokémon", nextPokemon: "Next Pokémon",
      capture: "Pokémon GO availability", noHabitat: "No habitat listed",
      spawnType: "Spawn type",
      spawnLegendary: "Legendary (spawn-type overview)",
      spawnEvolution: "Evolution only (spawn-type overview)",
      spawnEvent: "Event only (spawn-type overview)",
      spawnTypeNote: "From the supplied overview; this does not confirm current availability.",
      legend: "Legendary Pokémon (PokéAPI classification)",
      mythical: "Mythical Pokémon (PokéAPI classification)",
      ordinary: "Not classified as Legendary or Mythical by PokéAPI.",
      wildCategory: "Wild availability · Pokémon GO Wiki",
      wildListed: "Listed in the linked Pokémon GO Wiki category for Pokémon available in the wild.",
      wildNotListed: "Not listed in that category; this does not prove the Pokémon cannot appear in the wild.",
      wildRegionalNote: "Regional wild availability is noted below, although this species is not in the linked category.",
      wildSnapshotUnavailable: "The bundled wild-availability category could not be loaded.",
      availabilityNote: "Regional locations and encounter methods can change with events and game updates.",
      noCondition: "The API does not list an evolution condition.",
      resetConfirm: "Reset all Pokédex progress and favorites? This cannot be undone unless you exported a backup.",
      importConfirm: "Import this Pokédex save and replace the progress currently stored in this browser?",
      imported: "Pokédex save imported.", exported: "Pokédex save exported.",
      resetDone: "Pokédex progress and favorites reset.", saveError: "Could not save the Pokédex. Check this browser's storage settings.",
      invalidFile: "This file is not a valid Pokédex save.", invalidEntries: "The save contains invalid Pokémon entries.",
      loadError: "Could not load the bundled Pokédex data.",
      frameLoadError: "Could not load the Pokémon card list."
    },
    de: {
      title: "Pokédex — Pokémon-GO-Tools", eyebrow: "Pokémon-Sammlung", pageTitle: "Pokédex",
      subtitle: "Entdecke Pokémon in der Reihenfolge des Nationalen Pokédex.", homeTitle: "Wähle dein Tool",
      homeSubtitle: "Deine Sammlungen bleiben lokal auf diesem Gerät gespeichert.",
      medalDescription: "Verfolge deinen Fortschritt bei Pokémon-GO-Medaillen", pokedexDescription: "Pokémon nach Region entdecken und abhaken",
      homeLabel: "Zur Auswahl", exportLabel: "⇧ Exportieren", importLabel: "⇩ Importieren", resetLabel: "↺ Zurücksetzen",
      filterMenuLabel: "Filter",
      searchLabel: "Pokémon suchen", searchPlaceholder: "Name oder Nummer (z. B. Pikachu oder 25)",
      filterLabel: "Nach Fortschritt filtern", filterAll: "Alle Pokémon", filterMissing: "Fehlende", filterCaught: "Vollständige",
      favoritesLabel: "Favoriten", addFavorite: "Zu Favoriten hinzufügen", removeFavorite: "Aus Favoriten entfernen",
      evolutionFilterLabel: "Entwicklung", evolvedFilterLabel: "Entsteht aus einer Entwicklung",
      baseFilterLabel: "Entsteht nicht aus einer Entwicklung",
      categoryFilterLabel: "Verfügbarkeit", regionalFilterLabel: "Regionale Pokémon", wildFilterLabel: "Wildspawn-Pokémon",
      filterCount: "{count} Filter",
      regionProgress: "{caught} / {total} gefangen",
      countLabel: "Registriert · nach Region", countAriaLabel: "Registrierte Pokémon nach Region anzeigen",
      regionOverviewTitle: "Pokédex-Fortschritt nach Region", regionOverviewDescription: "Registrierte Pokémon in jeder Region.",
      regionSummaryProgress: "{caught} / {total} registriert",
      results: "{shown} von {total} Pokémon", noResults: "Keine Pokémon gefunden. Versuche einen anderen Namen oder eine andere Pokédex-Nummer.",
      caught: "Registriert", checkStart: "Check-Modus starten", checkStop: "Check-Modus beenden",
      checkAll: "Alle sichtbaren abhaken", uncheckAll: "Alle sichtbaren Haken entfernen",
      checkAllConfirm: "Alle sichtbaren Pokémon als gefangen markieren?",
      uncheckAllConfirm: "Den Gefangen-Status aller sichtbaren Pokémon entfernen?",
      hintOn: "Tippe Pokémon an oder hake alle sichtbaren Pokémon auf einmal ab.",
      hintOff: "Wähle ein Pokémon aus, um seine PokéAPI-Informationen zu sehen.",
      base: "Basisform (keine Vorentwicklung angegeben)", evolvesFrom: "Entwickelt sich aus",
      evolution: "Entwicklung", habitat: "PokéAPI-Lebensraum", classification: "Klassifikation",
      evolutionFamily: "Entwicklungsfamilie", familyProgress: "{caught} / {total} freigeschaltet",
      familyRegistered: "Freigeschaltet", familyMissing: "Noch nicht freigeschaltet",
      markRegistered: "Als freigeschaltet markieren", removeRegistered: "Freischaltung entfernen",
      viewPokemon: "Informationen anzeigen für",
      pokemonNavigation: "Pokémon-Navigation",
      previousPokemon: "Vorheriges Pokémon", nextPokemon: "Nächstes Pokémon",
      capture: "Verfügbarkeit in Pokémon GO", noHabitat: "Kein Lebensraum angegeben",
      spawnType: "Spawn-Typ",
      spawnLegendary: "Legendär (Spawn-Typ-Übersicht)",
      spawnEvolution: "Nur durch Entwicklung (Spawn-Typ-Übersicht)",
      spawnEvent: "Eventgebunden (Spawn-Typ-Übersicht)",
      spawnTypeNote: "Aus der bereitgestellten Übersicht; keine Bestätigung der aktuellen Verfügbarkeit.",
      legend: "Legendäres Pokémon (PokéAPI-Klassifikation)",
      mythical: "Mysteriöses Pokémon (PokéAPI-Klassifikation)",
      ordinary: "Von PokéAPI nicht als Legendär oder Mysteriös klassifiziert.",
      wildCategory: "Wildverfügbarkeit · Pokémon-GO-Wiki",
      wildListed: "In der verlinkten Pokémon-GO-Wiki-Kategorie für wild verfügbare Pokémon aufgeführt.",
      wildNotListed: "Nicht in dieser Kategorie aufgeführt; das beweist nicht, dass das Pokémon nie wild erscheint.",
      wildRegionalNote: "Eine regionale Wildverfügbarkeit ist unten angegeben, obwohl die Art nicht in der verlinkten Kategorie steht.",
      wildSnapshotUnavailable: "Die lokal eingebundene Wild-Kategorie konnte nicht geladen werden.",
      availabilityNote: "Regionale Fundorte und Begegnungsarten können sich durch Events und Spielupdates ändern.",
      noCondition: "Die API führt keine Entwicklungsbedingung auf.",
      resetConfirm: "Den gesamten Pokédex-Fortschritt und alle Favoriten zurücksetzen? Ohne exportierte Sicherung kann dies nicht rückgängig gemacht werden.",
      importConfirm: "Diesen Pokédex-Spielstand importieren und den aktuell gespeicherten Fortschritt ersetzen?",
      imported: "Pokédex-Spielstand importiert.", exported: "Pokédex-Spielstand exportiert.",
      resetDone: "Pokédex-Fortschritt und Favoriten zurückgesetzt.", saveError: "Pokédex konnte nicht gespeichert werden. Prüfe die Speichereinstellungen des Browsers.",
      invalidFile: "Diese Datei ist kein gültiger Pokédex-Spielstand.", invalidEntries: "Der Spielstand enthält ungültige Pokémon-Einträge.",
      loadError: "Die lokal eingebundenen Pokédex-Daten konnten nicht geladen werden.",
      frameLoadError: "Die Pokémon-Karten konnten nicht geladen werden."
    }
  };
  let language = localStorage.getItem("pokemon-go-medal-tracker-language") === "de" ? "de" : "en";
  let checkMode = false;
  let visiblePokemon = pokemon;
  let dialogPokemonId = null;
  let toastTimer;

  function currentStrings() {
    return strings[language];
  }

  function updatePokemonNavigation() {
    const currentIndex = visiblePokemon.findIndex((entry) => entry.id === dialogPokemonId);
    previousPokemonButton.disabled = currentIndex <= 0;
    nextPokemonButton.disabled = currentIndex < 0 || currentIndex >= visiblePokemon.length - 1;
  }

  function navigatePokemon(direction) {
    const currentIndex = visiblePokemon.findIndex((entry) => entry.id === dialogPokemonId);
    const nextEntry = visiblePokemon[currentIndex + direction];
    if (currentIndex < 0 || !nextEntry) return;
    showPokemon(nextEntry);
  }

  function escaped(value) {
    return String(value || "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function readCaught() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      if (!saved || typeof saved !== "object" || !saved.caught || typeof saved.caught !== "object" || Array.isArray(saved.caught)) return {};
      return Object.fromEntries(Object.entries(saved.caught).filter(([id, value]) => /^\d+$/.test(id) && value === true));
    } catch (error) {
      console.error("Could not read the saved Pokédex progress.", error);
      return {};
    }
  }

  function readFavorites() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      if (!saved || typeof saved !== "object" || !saved.favorites || typeof saved.favorites !== "object" || Array.isArray(saved.favorites)) return {};
      return Object.fromEntries(Object.entries(saved.favorites).filter(([id, value]) => /^\d+$/.test(id) && value === true));
    } catch (error) {
      console.error("Could not read saved Pokédex favorites.", error);
      return {};
    }
  }

  const caught = readCaught();
  const favorites = readFavorites();

  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ version: 1, caught, favorites }));
      return true;
    } catch (error) {
      console.error("Could not save Pokédex progress to this browser.", error);
      showToast(currentStrings().saveError);
      return false;
    }
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function formatApiName(value) {
    return String(value || "").replace(/-/g, " ").replace(/\b\w/g, (character) => character.toUpperCase());
  }

  function updateCount() {
    const total = Object.keys(caught).length;
    countElement.textContent = `${new Intl.NumberFormat(language === "de" ? "de-DE" : "en-US").format(total)} / ${new Intl.NumberFormat(language === "de" ? "de-DE" : "en-US").format(pokemon.length)}`;
  }

  function renderRegionSummary() {
    const text = currentStrings();
    const formatNumber = (value) => new Intl.NumberFormat(language === "de" ? "de-DE" : "en-US").format(value);
    regionSummaryElement.innerHTML = [...pokemonByRegion.entries()].map(([regionOrder, entries]) => {
      const caughtCount = entries.filter((entry) => Boolean(caught[entry.id])).length;
      const total = entries.length;
      const regionName = regionNames[language][regionOrder] || "";
      const progressText = text.regionSummaryProgress
        .replace("{caught}", formatNumber(caughtCount))
        .replace("{total}", formatNumber(total));
      return `<div class="pokedex-region-summary-row">
        <div class="pokedex-region-summary-label"><strong>${escaped(regionName)}</strong><span>${escaped(progressText)}</span></div>
        <progress max="${total}" value="${caughtCount}" aria-label="${escaped(regionName)}"></progress>
      </div>`;
    }).join("");
  }

  function updateStickyRegion() {
    if (!regionsElement || !regionsFrameWindow) return;
    const regionMarker = regionsFrame.clientHeight / 2;
    const sections = [...regionsElement.querySelectorAll(".pokedex-region")];
    const activeSection = sections.find((section) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= regionMarker && bounds.bottom > regionMarker;
    }) || sections.find((section) => section.getBoundingClientRect().top > regionMarker) || sections[sections.length - 1];
    if (!activeSection) {
      toolbarElement.classList.remove("has-current-region");
      return;
    }
    const regionOrder = Number(activeSection.dataset.regionOrder);
    const regionEntries = pokemonByRegion.get(regionOrder) || [];
    const caughtCount = regionEntries.filter((entry) => Boolean(caught[entry.id])).length;
    const formatNumber = (value) => new Intl.NumberFormat(language === "de" ? "de-DE" : "en-US").format(value);
    currentRegionElement.textContent = regionNames[language][regionOrder] || "";
    regionProgressElement.textContent = currentStrings().regionProgress
      .replace("{caught}", formatNumber(caughtCount))
      .replace("{total}", formatNumber(regionEntries.length));
    toolbarElement.classList.add("has-current-region");
  }

  function updateFilterTrigger() {
    const selectedProgress = progressFilterMenu.querySelector('input[name="pokedex-progress-filter"]:checked');
    const text = currentStrings();
    let activeFilterCount = 0;
    if (selectedProgress && selectedProgress.value !== "all") activeFilterCount += 1;
    if (favoritesFilter.checked) activeFilterCount += 1;
    if (evolvedFilter.checked !== baseFilter.checked) activeFilterCount += 1;
    if (regionalFilter.checked) activeFilterCount += 1;
    if (wildFilter.checked) activeFilterCount += 1;
    if (activeFilterCount === 0) {
      progressFilterCurrent.textContent = text.filterAll;
      return;
    }
    if (language === "de") {
      progressFilterCurrent.textContent = text.filterCount.replace("{count}", activeFilterCount);
      return;
    }
    const countLabel = activeFilterCount === 1 ? text.filterCountLabelSingular : text.filterCountLabelPlural;
    progressFilterCurrent.textContent = text.filterCount
      .replace("{count}", activeFilterCount)
      .replace("{countLabel}", countLabel);
  }

  function render() {
    if (!regionsElement || !regionsFrameWindow) return;
    if (!pokemon.length) {
      visiblePokemon = [];
      updateCheckAllButton();
      regionsElement.textContent = currentStrings().loadError;
      updatePokemonNavigation();
      updateStickyRegion();
      return;
    }
    const query = searchInput.value.trim().toLocaleLowerCase();
    const numberQuery = query.replace(/^#/, "");
    const isNumberQuery = /^\d+$/.test(numberQuery);
    const selectedProgress = progressFilterMenu.querySelector('input[name="pokedex-progress-filter"]:checked');
    const progress = selectedProgress ? selectedProgress.value : "all";
    const onlyFavorites = favoritesFilter.checked;
    const onlyEvolved = evolvedFilter.checked;
    const onlyBase = baseFilter.checked;
    const onlyRegional = regionalFilter.checked;
    const onlyWild = wildFilter.checked;
    visiblePokemon = pokemon.filter((entry) => {
      const isCaught = Boolean(caught[entry.id]);
      if ((progress === "missing" && isCaught) || (progress === "caught" && !isCaught) || (onlyFavorites && !favorites[entry.id])) return false;
      if (onlyEvolved !== onlyBase) {
        const canEvolveFromEvolution = Boolean(entry.evolvesFrom);
        if (onlyEvolved && !canEvolveFromEvolution) return false;
        if (onlyBase && canEvolveFromEvolution) return false;
      }
      const records = locationNotes[String(entry.id)] || [];
      if (onlyRegional && !records.some((record) => String(record.type || "").startsWith("regional-"))) return false;
      if (onlyWild) {
        const isListedAsWild = wildSpecies.has(entry.id);
        const hasWildSpawnNote = records.some((record) =>
          ["regional-wild", "regional-raid-wild", "regional-event-wild"].includes(record.type)
        );
        if (!isListedAsWild && !hasWildSpawnNote) return false;
      }
      if (!query) return true;
      if (isNumberQuery) return entry.id === Number(numberQuery);
      const regionalNames = (locationNotes[String(entry.id)] || [])
        .map((note) => `${note.form || ""} ${note.method || ""}`)
        .join(" ");
      return `${entry.name} ${entry.nameDe || ""} ${regionalNames}`.toLocaleLowerCase().includes(query);
    });
    const formatNumber = (value) => new Intl.NumberFormat(language === "de" ? "de-DE" : "en-US").format(value);
    resultsElement.textContent = currentStrings().results
      .replace("{shown}", formatNumber(visiblePokemon.length))
      .replace("{total}", formatNumber(pokemon.length));
    if (!visiblePokemon.length) {
      regionsElement.innerHTML = `<div class="empty-state">${escaped(currentStrings().noResults)}</div>`;
      regionsFrameWindow.scrollTo(0, 0);
      updateCount();
      updateCheckAllButton();
      updatePokemonNavigation();
      updateStickyRegion();
      return;
    }
    const groups = new Map();
    for (const entry of visiblePokemon) {
      if (!groups.has(entry.regionOrder)) groups.set(entry.regionOrder, []);
      groups.get(entry.regionOrder).push(entry);
    }
    const scrollTop = regionsFrameWindow.scrollY;
    regionsElement.innerHTML = [...groups.entries()].map(([regionOrder, entries]) => {
      const regionName = regionNames[language][regionOrder] || `Generation ${entries[0].generation}`;
      return `<section class="pokedex-region" data-region-order="${regionOrder}" aria-labelledby="region-${regionOrder}">
        <div class="pokedex-region-heading"><h2 id="region-${regionOrder}">${escaped(regionName)}</h2><span>${entries.length} Pokémon</span></div>
        <div class="pokedex-grid">${entries.map((entry) => {
          const isCaught = Boolean(caught[entry.id]);
          const isFavorite = Boolean(favorites[entry.id]);
          const name = language === "de" ? entry.nameDe || entry.name : entry.name;
          return `<button class="pokemon-card${isCaught ? " is-caught" : ""}${isFavorite ? " is-favorite" : ""}" type="button" data-pokemon-id="${entry.id}" aria-pressed="${isCaught}" aria-label="#${String(entry.id).padStart(4, "0")} ${escaped(name)}${isCaught ? " — " + escaped(currentStrings().caught) : ""}">
            <span class="pokemon-number">#${String(entry.id).padStart(4, "0")}</span>
            ${isFavorite ? '<span class="pokemon-favorite-indicator" aria-hidden="true">★</span>' : ""}
            <img class="pokemon-sprite" src="${escaped(entry.sprite)}" alt="" width="112" height="112" loading="lazy" decoding="async">
            <span class="pokemon-name">${escaped(name)}</span>
          </button>`;
        }).join("")}</div>
      </section>`;
    }).join("");
    regionsFrameWindow.scrollTo(0, scrollTop);
    updateCount();
    updateCheckAllButton();
    updatePokemonNavigation();
    updateStickyRegion();
  }

  function updateCheckAllButton() {
    checkAllButton.hidden = !checkMode;
    checkAllButton.disabled = visiblePokemon.length === 0;
    const allCaught = visiblePokemon.length > 0 && visiblePokemon.every((entry) => Boolean(caught[entry.id]));
    checkAllButton.textContent = allCaught ? currentStrings().uncheckAll : currentStrings().checkAll;
  }

  function evolutionDescription(entry) {
    const details = entry.evolutionDetails || [];
    if (!details.length) return currentStrings().noCondition;
    const triggerNames = language === "de"
      ? { "level-up": "Levelaufstieg", trade: "Tausch", "use-item": "Item verwenden", shed: "Abspaltung", spin: "Drehen" }
      : { "level-up": "level up", trade: "trade", "use-item": "use an item", shed: "shed", spin: "spin" };
    const labels = language === "de"
      ? { move: "Attacke", moveType: "Typ", affection: "Zuneigung", beauty: "Schönheit", party: "im Team", trade: "Tausch mit", rain: "bei Regen", upsideDown: "Konsole umdrehen", stats: "Angriff/Verteidigung" }
      : { move: "Move", moveType: "type", affection: "affection", beauty: "beauty", party: "in party", trade: "trade with", rain: "during rain", upsideDown: "turn device upside down", stats: "Attack/Defense" };
    return details.map((detail) => {
      const parts = [];
      if (detail.trigger) parts.push(triggerNames[detail.trigger] || formatApiName(detail.trigger));
      if (detail.minLevel) parts.push(`${language === "de" ? "ab Level" : "at level"} ${detail.minLevel}`);
      if (detail.item) parts.push(`${language === "de" ? "mit" : "using"} ${formatApiName(detail.item)}`);
      if (detail.heldItem) parts.push(`${language === "de" ? "hält" : "holding"} ${formatApiName(detail.heldItem)}`);
      if (detail.timeOfDay) parts.push(language === "de" ? ({ day: "tagsüber", night: "nachts" }[detail.timeOfDay] || detail.timeOfDay) : detail.timeOfDay);
      if (detail.minHappiness !== null && detail.minHappiness !== undefined) parts.push(`${language === "de" ? "Freundschaft" : "happiness"} ≥ ${detail.minHappiness}`);
      if (detail.location) parts.push(`${language === "de" ? "Ort" : "location"}: ${formatApiName(detail.location)}`);
      if (detail.minAffection !== null && detail.minAffection !== undefined) parts.push(`${labels.affection} ≥ ${detail.minAffection}`);
      if (detail.knownMove) parts.push(`${labels.move}: ${formatApiName(detail.knownMove)}`);
      if (detail.knownMoveType) parts.push(`${labels.moveType}: ${formatApiName(detail.knownMoveType)}`);
      if (detail.gender !== null && detail.gender !== undefined) parts.push(`${language === "de" ? "Geschlecht" : "gender"}: ${detail.gender === 1 ? (language === "de" ? "weiblich" : "female") : (language === "de" ? "männlich" : "male")}`);
      if (detail.relativePhysicalStats !== null && detail.relativePhysicalStats !== undefined) {
        const stats = detail.relativePhysicalStats === -1 ? (language === "de" ? "Angriff < Verteidigung" : "Attack < Defense")
          : detail.relativePhysicalStats === 1 ? (language === "de" ? "Angriff > Verteidigung" : "Attack > Defense")
            : `${labels.stats}: ${detail.relativePhysicalStats}`;
        parts.push(stats);
      }
      if (detail.needsOverworldRain) parts.push(labels.rain);
      if (detail.turnUpsideDown) parts.push(labels.upsideDown);
      if (detail.partySpecies) parts.push(`${formatApiName(detail.partySpecies)} ${labels.party}`);
      if (detail.partyType) parts.push(`${formatApiName(detail.partyType)} ${labels.party}`);
      if (detail.tradeSpecies) parts.push(`${labels.trade} ${formatApiName(detail.tradeSpecies)}`);
      if (detail.minBeauty) parts.push(`${labels.beauty} ≥ ${detail.minBeauty}`);
      return parts.join(" · ") || currentStrings().noCondition;
    }).join(language === "de" ? " oder " : " or ");
  }

  function availabilityDetails(entry, name) {
    const records = locationNotes[String(entry.id)] || [];
    const text = currentStrings();
    const spawnTypeLabels = {
      legendary: text.spawnLegendary,
      "evolution-only": text.spawnEvolution,
      "event-only": text.spawnEvent
    };
    const spawnTypeLabel = spawnTypeLabels[spawnTypes[String(entry.id)]];
    const spawnTypeInfo = spawnTypeLabel
      ? `<div class="pokemon-wild-status pokemon-spawn-type"><strong>${escaped(text.spawnType)}</strong><p>${escaped(spawnTypeLabel)}</p><p>${escaped(text.spawnTypeNote)}</p></div>`
      : "";
    const isListedAsWild = wildSpecies.has(entry.id);
    const hasRegionalWildNote = records.some((record) => ["regional-wild", "regional-raid-wild", "regional-event-wild"].includes(record.type));
    const wildStatus = !wildSnapshotLoaded ? text.wildSnapshotUnavailable
      : isListedAsWild ? text.wildListed
        : hasRegionalWildNote ? text.wildRegionalNote : text.wildNotListed;
    const sourceLink = `<a href="https://pokemongo.fandom.com/wiki/Category:Pok%C3%A9mon_available_in_wild" target="_blank" rel="noopener noreferrer">${escaped(text.wildCategory)}</a>`;
    const status = `<div class="pokemon-wild-status"><strong>${sourceLink}</strong><p>${escaped(wildStatus)}</p></div>`;
    if (!records.length) {
      return `${spawnTypeInfo}${status}`;
    }
    const entries = records.map((record) => {
      const label = record.form || name;
      const method = record.method
        ? (language === "de" ? record.method.replace(/^Evolve /, "Entwicklung aus ") : record.method)
        : "";
      const type = locationTypeNames[language][record.type] || "";
      return `<div class="pokemon-location-entry">
        <strong>${escaped(label)}</strong>
        <p>${escaped(record.location)}</p>
        <span>${escaped(type)}</span>
        ${method ? `<span>${escaped(method)}</span>` : ""}
      </div>`;
    }).join("");
    return `${spawnTypeInfo}${status}<div class="pokemon-location-list">${entries}</div><p class="pokemon-info-note">${escaped(text.availabilityNote)}</p>`;
  }

  function evolutionFamilyMarkup(entry) {
    const text = currentStrings();
    const family = evolutionFamilyById.get(entry.id) || [entry];
    const registeredCount = family.filter((member) => Boolean(caught[member.id])).length;
    const formatNumber = (value) => new Intl.NumberFormat(language === "de" ? "de-DE" : "en-US").format(value);
    const members = family.map((member) => {
      const name = language === "de" ? member.nameDe || member.name : member.name;
      const isCaught = Boolean(caught[member.id]);
      const isCurrent = member.id === entry.id;
      return `<button class="pokemon-evolution-member${isCaught ? " is-registered" : ""}${isCurrent ? " is-current" : ""}" type="button" data-pokemon-id="${member.id}"${isCurrent ? ' aria-current="true"' : ""} aria-label="${escaped(text.viewPokemon)} ${escaped(name)}">
        <img src="${escaped(member.sprite)}" alt="" width="56" height="56" loading="lazy">
        <strong>${escaped(name)}</strong>
        <span>#${String(member.id).padStart(4, "0")}</span>
        <span class="pokemon-evolution-status">${escaped(isCaught ? text.familyRegistered : text.familyMissing)}</span>
      </button>`;
    }).join("");
    const progress = text.familyProgress
      .replace("{caught}", formatNumber(registeredCount))
      .replace("{total}", formatNumber(family.length));
    return `<div class="pokemon-evolution-family-heading"><h4>${escaped(text.evolutionFamily)}</h4><span>${escaped(progress)}</span></div>
      <div class="pokemon-evolution-family">${members}</div>`;
  }

  function showPokemon(entry) {
    dialogPokemonId = entry.id;
    const text = currentStrings();
    const name = language === "de" ? entry.nameDe || entry.name : entry.name;
    const isFavorite = Boolean(favorites[entry.id]);
    const favoriteAction = isFavorite ? text.removeFavorite : text.addFavorite;
    const parent = entry.evolvesFrom
      ? (language === "de" ? entry.evolvesFromDe || entry.evolvesFrom : entry.evolvesFrom)
      : "";
    const classification = entry.isLegendary ? text.legend
      : entry.isMythical ? text.mythical : text.ordinary;
    const habitat = language === "de" ? entry.habitatDe : formatApiName(entry.habitat);
    dialogContent.innerHTML = `<div class="pokemon-info-head">
      <img src="${escaped(entry.sprite)}" alt="" width="108" height="108">
      <div><h2 id="pokemon-dialog-title">${escaped(name)}</h2><p>#${String(entry.id).padStart(4, "0")} · ${escaped(regionNames[language][entry.regionOrder] || "")}</p></div>
      <button class="pokemon-registration-toggle${caught[entry.id] ? " is-registered" : ""}" type="button" data-pokemon-id="${entry.id}" aria-pressed="${Boolean(caught[entry.id])}" aria-label="${escaped(caught[entry.id] ? text.removeRegistered : text.markRegistered)} ${escaped(name)}" title="${escaped(caught[entry.id] ? text.removeRegistered : text.markRegistered)}">${caught[entry.id] ? "✓" : "○"}</button>
      <button class="pokemon-favorite-toggle${isFavorite ? " is-favorite" : ""}" type="button" data-pokemon-id="${entry.id}" aria-pressed="${isFavorite}" aria-label="${escaped(favoriteAction)} ${escaped(name)}" title="${escaped(favoriteAction)} ${escaped(name)}">${isFavorite ? "★" : "☆"}</button>
    </div>
    <section class="pokemon-info-section"><h3>${escaped(text.evolution)}</h3><p>${parent ? `${escaped(text.evolvesFrom)} ${escaped(parent)}.<br>${escaped(evolutionDescription(entry))}` : escaped(text.base)}</p>${evolutionFamilyMarkup(entry)}</section>
    <section class="pokemon-info-section"><h3>${escaped(text.habitat)}</h3><p>${escaped(habitat || text.noHabitat)}</p></section>
    <section class="pokemon-info-section"><h3>${escaped(text.classification)}</h3><p>${escaped(classification)}</p></section>
    <section class="pokemon-info-section"><h3>${escaped(text.capture)}</h3>${availabilityDetails(entry, name)}</section>`;
    if (!dialog.open) dialog.showModal();
    updatePokemonNavigation();
  }

  dialogContent.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-pokemon-id]");
    if (!button) return;
    const entry = pokemon.find((item) => item.id === Number(button.dataset.pokemonId));
    if (!entry) return;
    if (button.classList.contains("pokemon-evolution-member")) {
      showPokemon(entry);
      return;
    }
    if (button.classList.contains("pokemon-registration-toggle")) {
      if (caught[entry.id]) delete caught[entry.id];
      else caught[entry.id] = true;
      persist();
      render();
      showPokemon(entry);
      return;
    }
    if (!button.classList.contains("pokemon-favorite-toggle")) return;
    if (favorites[entry.id]) delete favorites[entry.id];
    else favorites[entry.id] = true;
    persist();
    const isFavorite = Boolean(favorites[entry.id]);
    const name = language === "de" ? entry.nameDe || entry.name : entry.name;
    const favoriteAction = isFavorite ? currentStrings().removeFavorite : currentStrings().addFavorite;
    button.classList.toggle("is-favorite", isFavorite);
    button.setAttribute("aria-pressed", String(isFavorite));
    button.setAttribute("aria-label", `${favoriteAction} ${name}`);
    button.title = `${favoriteAction} ${name}`;
    button.textContent = isFavorite ? "★" : "☆";
    render();
  });

  function handlePokemonCardClick(event) {
    const card = event.target.closest(".pokemon-card");
    if (!card) return;
    const entry = pokemon.find((item) => item.id === Number(card.dataset.pokemonId));
    if (!entry) return;
    if (checkMode) {
      if (caught[entry.id]) delete caught[entry.id];
      else caught[entry.id] = true;
      persist();
      render();
    } else {
      showPokemon(entry);
    }
  }

  function setCheckMode(enabled) {
    checkMode = enabled;
    checkModeButton.setAttribute("aria-pressed", String(enabled));
    checkModeButton.textContent = enabled ? "🔓" : "🔒";
    checkModeButton.title = enabled ? currentStrings().checkStop : currentStrings().checkStart;
    checkModeButton.setAttribute("aria-label", checkModeButton.title);
    document.getElementById("pokedex-hint").textContent = enabled ? currentStrings().hintOn : currentStrings().hintOff;
    updateCheckAllButton();
  }

  checkModeButton.addEventListener("click", () => setCheckMode(!checkMode));
  checkAllButton.addEventListener("click", () => {
    const shouldCheck = !visiblePokemon.every((entry) => Boolean(caught[entry.id]));
    if (!window.confirm(shouldCheck ? currentStrings().checkAllConfirm : currentStrings().uncheckAllConfirm)) return;
    for (const entry of visiblePokemon) {
      if (shouldCheck) caught[entry.id] = true;
      else delete caught[entry.id];
    }
    persist();
    render();
  });
  searchInput.addEventListener("input", render);
  document.addEventListener("pointerdown", (event) => {
    if (progressFilterMenu.open && !progressFilterMenu.contains(event.target)) {
      progressFilterMenu.open = false;
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && progressFilterMenu.open) {
      progressFilterMenu.open = false;
      progressFilterMenu.querySelector("summary").focus();
    }
  });
  progressFilterMenu.addEventListener("change", (event) => {
    if (event.target.name === "pokedex-progress-filter") {
      const selectedProgress = progressFilterMenu.querySelector('input[name="pokedex-progress-filter"]:checked');
      const selectedLabel = selectedProgress && selectedProgress.nextElementSibling;
      if (selectedLabel) progressFilterCurrent.textContent = selectedLabel.textContent;
    }
    document.getElementById("pokedex-filter-favorites-indicator").hidden = !favoritesFilter.checked;
    updateFilterTrigger();
    render();
  });
  window.addEventListener("resize", updateStickyRegion, { passive: true });
  function initializeRegionsFrame() {
    const frameDocument = regionsFrame.contentDocument;
    if (!frameDocument || frameDocument === initializedFrameDocument) return;
    const frameRegionsElement = frameDocument.getElementById("pokedex-regions");
    if (!frameRegionsElement) {
      if (frameDocument.URL !== "about:blank") {
        console.error("Could not find the Pokédex card list in its iframe.");
        resultsElement.textContent = currentStrings().frameLoadError;
      }
      return;
    }
    initializedFrameDocument = frameDocument;
    regionsElement = frameRegionsElement;
    regionsFrameWindow = regionsFrame.contentWindow;
    frameDocument.documentElement.lang = language;
    regionsElement.addEventListener("click", handlePokemonCardClick);
    frameDocument.addEventListener("pointerdown", () => {
      if (progressFilterMenu.open) progressFilterMenu.open = false;
    });
    regionsFrameWindow.addEventListener("scroll", updateStickyRegion, { passive: true });
    render();
  }
  regionsFrame.addEventListener("load", initializeRegionsFrame);
  if (regionsFrame.contentDocument
      && regionsFrame.contentDocument.readyState === "complete"
      && regionsFrame.contentDocument.getElementById("pokedex-regions")) {
    initializeRegionsFrame();
  }
  progressOpenButton.addEventListener("click", () => {
    renderRegionSummary();
    progressDialog.showModal();
    progressOpenButton.setAttribute("aria-expanded", "true");
  });
  document.getElementById("pokedex-progress-close").addEventListener("click", () => progressDialog.close());
  progressDialog.addEventListener("close", () => progressOpenButton.setAttribute("aria-expanded", "false"));
  progressDialog.addEventListener("click", (event) => {
    if (event.target === progressDialog) progressDialog.close();
  });
  document.getElementById("pokemon-dialog-close").addEventListener("click", () => dialog.close());
  previousPokemonButton.addEventListener("click", () => navigatePokemon(-1));
  nextPokemonButton.addEventListener("click", () => navigatePokemon(1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialogPokemonId = null;
    updatePokemonNavigation();
  });
  let swipeStart = null;
  dialogContent.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || event.target.closest("button, a, input, select, textarea, .pokemon-evolution-family")) {
      swipeStart = null;
      return;
    }
    swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  dialogContent.addEventListener("pointerup", (event) => {
    if (!swipeStart || swipeStart.id !== event.pointerId) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(deltaX) < 60 || Math.abs(deltaX) < Math.abs(deltaY) * 1.3) return;
    navigatePokemon(deltaX < 0 ? 1 : -1);
  });
  dialogContent.addEventListener("pointercancel", () => { swipeStart = null; });

  function updateLanguage() {
    language = localStorage.getItem("pokemon-go-medal-tracker-language") === "de" ? "de" : "en";
    const text = currentStrings();
    document.documentElement.lang = language;
    regionsFrame.title = language === "de" ? "Pokédex-Pokémon-Karten" : "Pokédex Pokémon cards";
    if (regionsFrame.contentDocument && regionsFrame.contentDocument.documentElement) {
      regionsFrame.contentDocument.documentElement.lang = language;
    }
    if (document.body.dataset.tool === "pokedex") document.title = text.title;
    document.getElementById("tool-home-title").textContent = text.homeTitle;
    document.getElementById("tool-home-subtitle").textContent = text.homeSubtitle;
    document.getElementById("medal-tool-description").textContent = text.medalDescription;
    document.getElementById("pokedex-tool-description").textContent = text.pokedexDescription;
    document.getElementById("tool-home-label").textContent = text.homeLabel;
    document.getElementById("pokedex-filter-trigger").setAttribute("aria-label", text.filterMenuLabel);
    document.getElementById("pokedex-eyebrow").textContent = text.eyebrow;
    document.getElementById("pokedex-title").textContent = text.pageTitle;
    document.getElementById("pokedex-subtitle").textContent = text.subtitle;
    document.getElementById("pokedex-count-label").textContent = text.countLabel;
    progressOpenButton.setAttribute("aria-label", text.countAriaLabel);
    document.getElementById("pokedex-progress-title").textContent = text.regionOverviewTitle;
    document.getElementById("pokedex-progress-description").textContent = text.regionOverviewDescription;
    document.getElementById("pokedex-search-label").textContent = text.searchLabel;
    searchInput.placeholder = text.searchPlaceholder;
    document.getElementById("pokedex-progress-filter-label").textContent = text.filterLabel;
    document.querySelector("#pokedex-filter-all + span").textContent = text.filterAll;
    document.querySelector("#pokedex-filter-missing + span").textContent = text.filterMissing;
    document.querySelector("#pokedex-filter-caught + span").textContent = text.filterCaught;
    document.getElementById("pokedex-evolution-filter-label").textContent = text.evolutionFilterLabel;
    document.getElementById("pokedex-filter-evolved-label").textContent = text.evolvedFilterLabel;
    document.getElementById("pokedex-filter-base-label").textContent = text.baseFilterLabel;
    document.getElementById("pokedex-category-filter-label").textContent = text.categoryFilterLabel;
    document.getElementById("pokedex-filter-regional-label").textContent = text.regionalFilterLabel;
    document.getElementById("pokedex-filter-wild-label").textContent = text.wildFilterLabel;
    const selectedProgress = progressFilterMenu.querySelector('input[name="pokedex-progress-filter"]:checked');
    const selectedLabel = selectedProgress && selectedProgress.nextElementSibling;
    if (selectedLabel) progressFilterCurrent.textContent = selectedLabel.textContent;
    updateFilterTrigger();
    document.getElementById("pokedex-favorites-label").textContent = `★ ${text.favoritesLabel}`;
    document.getElementById("pokemon-dialog-navigation").setAttribute("aria-label", text.pokemonNavigation);
    previousPokemonButton.setAttribute("aria-label", text.previousPokemon);
    previousPokemonButton.title = text.previousPokemon;
    nextPokemonButton.setAttribute("aria-label", text.nextPokemon);
    nextPokemonButton.title = text.nextPokemon;
    document.getElementById("pokedex-export").innerHTML = text.exportLabel;
    document.getElementById("pokedex-import-button").innerHTML = text.importLabel;
    document.getElementById("pokedex-reset").innerHTML = text.resetLabel;
    document.querySelectorAll("[data-pokedex-setting-action]").forEach((button) => {
      const label = {
        export: text.exportLabel,
        import: text.importLabel,
        reset: text.resetLabel
      }[button.dataset.pokedexSettingAction];
      if (label) button.innerHTML = label;
    });
    setCheckMode(checkMode);
    render();
    if (dialog.open) dialog.close();
  }

  window.addEventListener("app-language-change", updateLanguage);

  document.getElementById("pokedex-export").addEventListener("click", () => {
    const backup = {
      app: "pokemon-go-pokedex",
      version: 1,
      exportedAt: new Date().toISOString(),
      caught,
      favorites
    };
    const file = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `pokemon-go-pokedex-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    showToast(currentStrings().exported);
  });

  const importInput = document.getElementById("pokedex-import-file");
  document.getElementById("pokedex-import-button").addEventListener("click", () => importInput.click());
  importInput.addEventListener("change", async () => {
    const file = importInput.files && importInput.files[0];
    if (!file) return;
    try {
      const imported = JSON.parse(await file.text());
      if (!imported || imported.app !== "pokemon-go-pokedex" || imported.version !== 1 || !imported.caught || typeof imported.caught !== "object" || Array.isArray(imported.caught)) {
        throw new Error(currentStrings().invalidFile);
      }
      if (imported.favorites !== undefined && (!imported.favorites || typeof imported.favorites !== "object" || Array.isArray(imported.favorites))) {
        throw new Error(currentStrings().invalidEntries);
      }
      const validIds = new Set(pokemon.map((entry) => String(entry.id)));
      const validateEntries = (entries) => {
        const next = {};
        for (const [id, value] of Object.entries(entries)) {
          if (!validIds.has(id) || value !== true) throw new Error(currentStrings().invalidEntries);
          next[id] = true;
        }
        return next;
      };
      const nextCaught = validateEntries(imported.caught);
      const nextFavorites = imported.favorites ? validateEntries(imported.favorites) : {};
      if (!window.confirm(currentStrings().importConfirm)) return;
      for (const id of Object.keys(caught)) delete caught[id];
      for (const id of Object.keys(favorites)) delete favorites[id];
      Object.assign(caught, nextCaught);
      Object.assign(favorites, nextFavorites);
      const saved = persist();
      render();
      if (saved) showToast(currentStrings().imported);
    } catch (error) {
      console.error("Could not import Pokédex save.", error);
      window.alert(error instanceof SyntaxError ? currentStrings().invalidFile : error.message || currentStrings().invalidFile);
    } finally {
      importInput.value = "";
    }
  });

  document.getElementById("pokedex-reset").addEventListener("click", () => {
    if (!window.confirm(currentStrings().resetConfirm)) return;
    for (const id of Object.keys(caught)) delete caught[id];
    for (const id of Object.keys(favorites)) delete favorites[id];
    const saved = persist();
    render();
    if (saved) showToast(currentStrings().resetDone);
  });

  settingsPopover.addEventListener("click", (event) => {
    const button = event.target.closest("[data-pokedex-setting-action]");
    if (!button) return;
    const actionIds = {
      export: "pokedex-export",
      import: "pokedex-import-button",
      reset: "pokedex-reset"
    };
    const target = document.getElementById(actionIds[button.dataset.pokedexSettingAction]);
    if (!target) return;
    target.click();
    settingsPopover.hidden = true;
    settingsToggle.setAttribute("aria-expanded", "false");
    settingsToggle.setAttribute("aria-label", "Open settings");
  });

  function openTool(tool) {
    const isHome = tool === "home";
    const isMedals = tool === "medals";
    home.hidden = !isHome;
    medalTool.hidden = !isMedals;
    pokedexTool.hidden = isHome || isMedals;
    homeButton.hidden = isHome;
    document.body.dataset.tool = tool;
    document.querySelectorAll(".settings-popover [data-setting-action]").forEach((button) => {
      button.hidden = !isMedals;
    });
    document.querySelectorAll(".settings-popover [data-pokedex-setting-action]").forEach((button) => {
      button.hidden = tool !== "pokedex";
    });
    if (isMedals) document.title = language === "de" ? "Medaillentracker — Pokémon GO" : "Medal Tracker — Pokémon GO";
    else if (tool === "pokedex") document.title = currentStrings().title;
    else document.title = "Pokémon GO Tools";
    if (tool === "pokedex") render();
    window.scrollTo(0, 0);
  }

  document.querySelectorAll("[data-open-tool]").forEach((button) => {
    button.addEventListener("click", () => openTool(button.dataset.openTool));
  });
  homeButton.addEventListener("click", () => openTool("home"));

  document.body.dataset.tool = "home";
  updateLanguage();
  document.title = "Pokémon GO Tools";
  if (!pokemon.length) console.error("Bundled Pokédex data is missing or empty.");
  if (!wildSnapshotLoaded) console.error("Bundled wild-availability data is missing or invalid.");
})();
