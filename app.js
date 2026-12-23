"use strict";
    const MEDAL_NAMES_EN = {
      "Fairy-Tale Girl": "Fairy Tale Girl"
    };

    const MEDAL_NAMES_DE = {
      "Jogger": "Jogger", "Kanto": "Kanto", "Collector": "Sammler", "Scientist": "Forscher",
      "Breeder": "Züchter", "Backpacker": "Backpacker", "Sightseer": "Urlauber", "Fisher": "Angler",
      "Battle Girl": "Kämpferin", "Ace Trainer": "Ass-Trainer", "Youngster": "Knirps",
      "Pikachu Fan": "Pikachu-Fan", "Unown": "Icognito", "Johto": "Johto", "Champion": "Champion",
      "Battle Legend": "Kampflegende", "Berry Master": "Beerenmeister", "Gym Leader": "Arenaleiter",
      "Hoenn": "Hoenn", "Pokémon Ranger": "Pokémon Ranger", "Idol": "Bühnenstar",
      "Gentleman": "Gentleman", "Pilot": "Pilot", "Sinnoh": "Sinnoh",
      "Great League Veteran": "Veteran der Superliga", "Ultra League Veteran": "Veteran der Hyperliga",
      "Master League Veteran": "Veteran der Meisterliga", "Cameraman": "Kameramann",
      "Unova": "Einall", "Purifier": "Erlöser", "Hero": "Held", "Ultra Hero": "Ultraheld",
      "Best Buddy": "Bester Kumpel", "Wayfarer": "Wayfarer", "Kalos": "Kalos", "Alola": "Alola",
      "Galar": "Galar", "Hisui": "Hisui", "Triathlete": "Triathlet", "Rising Star": "Trainerhoffnung",
      "Rising Star Duo": "Trainerhoffnungen", "Picnicker": "Picknicker", "Successor": "Erbfolgerin",
      "Mega Evolution Guru": "Guru der Mega-Entwicklung", "Friend Finder": "Freundefinder",
      "Raid Expert": "Raid-Experte", "Tiny Pokémon Collector": "Sammler winziger Pokémon",
      "Jumbo Pokémon Collector": "Sammler riesiger Pokémon", "Vivillon Collector": "Vivillon-Sammler",
      "Expert Navigator": "Profi-Navigator", "Paldea": "Paldea", "Showcase Star": "Showcase-Star",
      "Community Member": "Community-Mitglied", "Life of the Party": "Teamwork",
      "Bug Catcher": "Käfersammler", "Delinquent": "Halbstarke", "Dragon Tamer": "Drachenprofi",
      "Rocker": "Rocker", "Fairy-Tale Girl": "Träumerin", "Black Belt": "Schwarzgurt",
      "Kindler": "Hitzkopf", "Bird Keeper": "Vogelfänger", "Hex Maniac": "Hexe",
      "Gardener": "Gärtner", "Ruin Maniac": "Ruinenmaniac", "Skier": "Skifahrer",
      "Schoolkid": "Schulkind", "Punk Girl": "Punker", "Psychic": "Psycho",
      "Hiker": "Wanderer", "Rail Staff": "Eisenbahner", "Swimmer": "Schwimmer"
    };

    const MEDAL_TASKS_DE = {
      "Jogger": "Laufe insgesamt 10 km.", "Collector": "Fange Pokémon.",
      "Scientist": "Entwickle Pokémon.", "Breeder": "Brüte Eier aus.",
      "Backpacker": "Besuche PokéStops.", "Sightseer": "Drehe unterschiedliche PokéStops.",
      "Fisher": "Fange große Karpador.", "Youngster": "Fange winzige Rattfratz.",
      "Pikachu Fan": "Fange Pikachu.", "Tiny Pokémon Collector": "Fange XXS-Pokémon.",
      "Jumbo Pokémon Collector": "Fange XXL-Pokémon.", "Vivillon Collector": "Fange unterschiedliche Vivillon-Muster.",
      "Pokémon Ranger": "Schließe Feldforschungsaufgaben ab.", "Berry Master": "Füttere Pokémon in Arenen mit Beeren.",
      "Gym Leader": "Verteidige Arenen über einen längeren Zeitraum.", "Gentleman": "Tausche Pokémon.",
      "Pilot": "Sammle die Distanz der getauschten Pokémon.", "Idol": "Werde mit Trainern beste Freunde.",
      "Best Buddy": "Erreiche den Kumpel-Status „Bester Kumpel“ mit Pokémon.",
      "Friend Finder": "Empfiehl Pokémon GO an andere Trainer.", "Life of the Party": "Schließe Team-Herausforderungen ab.",
      "Cameraman": "Erlebe Überraschungsbegegnungen in GO-Schnappschuss.",
      "Purifier": "Erlöse Crypto-Pokémon.", "Successor": "Löse bei Pokémon Mega-Entwicklungen aus.",
      "Mega Evolution Guru": "Löse bei unterschiedlichen Pokémon-Arten Mega-Entwicklungen aus.",
      "Unown": "Fange unterschiedliche Icognito-Formen.", "Picnicker": "Hilf anderen Trainern mit Lockmodulen beim Fangen.",
      "Expert Navigator": "Schließe Routen ab.", "Triathlete": "Erreiche Serien von sieben Tagen.",
      "Showcase Star": "Gewinne PokéStop-Showcases.", "Wayfarer": "Verdiene Wayfarer-Vereinbarungen.",
      "Community Member": "Checke bei Community-Ambassador-Treffen ein.",
      "Battle Girl": "Gewinne Arenakämpfe.", "Ace Trainer": "Gewinne Kämpfe gegen Teamleiter.",
      "Champion": "Gewinne Raids.", "Rising Star": "Besiege unterschiedliche Pokémon-Arten in Raids.",
      "Rising Star Duo": "Gewinne Raids zusammen mit einem Freund.",
      "Raid Expert": "Erziele Trainer-Auszeichnungen in Raid-Kämpfen.",
      "Battle Legend": "Gewinne Legendäre Raids.", "Hero": "Besiege Mitglieder von Team GO Rocket.",
      "Ultra Hero": "Besiege den Boss von Team GO Rocket.", "Great League Veteran": "Gewinne Kämpfe in der Superliga.",
      "Ultra League Veteran": "Gewinne Kämpfe in der Hyperliga.", "Master League Veteran": "Gewinne Kämpfe in der Meisterliga.",
      "Kanto": "Registriere Pokémon aus der Kanto-Region im Pokédex.",
      "Johto": "Registriere Pokémon aus der Johto-Region im Pokédex.",
      "Hoenn": "Registriere Pokémon aus der Hoenn-Region im Pokédex.",
      "Sinnoh": "Registriere Pokémon aus der Sinnoh-Region im Pokédex.",
      "Unova": "Registriere Pokémon aus der Einall-Region im Pokédex.",
      "Kalos": "Registriere Pokémon aus der Kalos-Region im Pokédex.",
      "Alola": "Registriere Pokémon aus der Alola-Region im Pokédex.",
      "Galar": "Registriere Pokémon aus der Galar-Region im Pokédex.",
      "Hisui": "Registriere Pokémon aus der Hisui-Region im Pokédex.",
      "Paldea": "Registriere Pokémon aus der Paldea-Region im Pokédex.",
      "Schoolkid": "Fange Pokémon vom Typ Normal.", "Kindler": "Fange Pokémon vom Typ Feuer.",
      "Swimmer": "Fange Pokémon vom Typ Wasser.", "Gardener": "Fange Pokémon vom Typ Pflanze.",
      "Rocker": "Fange Pokémon vom Typ Elektro.", "Skier": "Fange Pokémon vom Typ Eis.",
      "Black Belt": "Fange Pokémon vom Typ Kampf.", "Punk Girl": "Fange Pokémon vom Typ Gift.",
      "Ruin Maniac": "Fange Pokémon vom Typ Boden.", "Bird Keeper": "Fange Pokémon vom Typ Flug.",
      "Psychic": "Fange Pokémon vom Typ Psycho.", "Bug Catcher": "Fange Pokémon vom Typ Käfer.",
      "Hiker": "Fange Pokémon vom Typ Gestein.", "Hex Maniac": "Fange Pokémon vom Typ Geist.",
      "Dragon Tamer": "Fange Pokémon vom Typ Drache.", "Delinquent": "Fange Pokémon vom Typ Unlicht.",
      "Fairy-Tale Girl": "Fange Pokémon vom Typ Fee.", "Rail Staff": "Fange Pokémon vom Typ Stahl."
    };

    const UI_TEXT = {
      en: {
        title: "Medal collection", eyebrow: "Your journey, at a glance",
        subtitle: "Keep track of your Pokémon GO medal progress. Your collection is saved only in this browser.",
        search: "Search medals...", allCategories: "All categories", favorites: "Favorites",
        medalsStarted: "Medals started", platinum: "Platinum medals", noMedals: "No medals found",
        tryFilter: "Try a different search or filter.", of: "of", autosaved: "Autosaved on this device",
        current: "Current progress", noTier: "No tier", allTiers: "All tiers complete", next: "Next:",
        reach: "Reach", reset: "Reset", maxTier: "Max tier", addFavorite: "Add", removeFavorite: "Remove",
        bronze: "Bronze", silver: "Silver", gold: "Gold", platinumTier: "Platinum",
        activity: "Activity", battle: "Battle", pokedex: "Pokédex", type: "Type"
      },
      de: {
        title: "Medaillensammlung", eyebrow: "Deine Reise auf einen Blick",
        subtitle: "Verfolge deinen Fortschritt bei Pokémon GO-Medaillen. Deine Sammlung wird nur in diesem Browser gespeichert.",
        search: "Medaillen suchen...", allCategories: "Alle Kategorien", favorites: "Favoriten",
        medalsStarted: "Begonnene Medaillen", platinum: "Platinmedaillen", noMedals: "Keine Medaillen gefunden",
        tryFilter: "Versuche eine andere Suche oder einen anderen Filter.", of: "von", autosaved: "Auf diesem Gerät gespeichert",
        current: "Aktueller Fortschritt", noTier: "Keine Stufe", allTiers: "Alle Stufen erreicht", next: "Nächste:",
        reach: "Erreiche", reset: "Zurücksetzen", maxTier: "Max. Stufe", addFavorite: "Zu Favoriten hinzufügen:",
        removeFavorite: "Aus Favoriten entfernen:", bronze: "Bronze", silver: "Silber", gold: "Gold",
        platinumTier: "Platin", activity: "Aktivität", battle: "Kampf", pokedex: "Pokédex", type: "Typ"
      }
    };

    const MEDAL_GAME_MASTER = {
      "Jogger": { id: "BADGE_TRAVEL_KM", order: 1, category: "Standard" },
      "Kanto": { id: "BADGE_POKEDEX_ENTRIES", order: 2, category: "Pokedex" },
      "Collector": { id: "BADGE_CAPTURE_TOTAL", order: 3, category: "Standard" },
      "Scientist": { id: "BADGE_EVOLVED_TOTAL", order: 4, category: "Standard" },
      "Breeder": { id: "BADGE_HATCHED_TOTAL", order: 5, category: "Standard" },
      "Backpacker": { id: "BADGE_POKESTOPS_VISITED", order: 6, category: "Standard" },
      "Sightseer": { id: "BADGE_UNIQUE_POKESTOPS", order: 7, category: "Standard" },
      "Fisher": { id: "BADGE_BIG_MAGIKARP", order: 8, category: "Standard" },
      "Battle Girl": { id: "BADGE_BATTLE_ATTACK_WON", order: 9, category: "Battle" },
      "Ace Trainer": { id: "BADGE_BATTLE_TRAINING_WON", order: 10, category: "Battle" },
      "Youngster": { id: "BADGE_SMALL_RATTATA", order: 11, category: "Standard" },
      "Pikachu Fan": { id: "BADGE_PIKACHU", order: 12, category: "Standard" },
      "Unown": { id: "BADGE_UNOWN", order: 13, category: "Standard" },
      "Johto": { id: "BADGE_POKEDEX_ENTRIES_GEN2", order: 14, category: "Pokedex" },
      "Champion": { id: "BADGE_RAID_BATTLE_WON", order: 15, category: "Battle" },
      "Battle Legend": { id: "BADGE_LEGENDARY_BATTLE_WON", order: 16, category: "Battle" },
      "Berry Master": { id: "BADGE_BERRIES_FED", order: 17, category: "Standard" },
      "Gym Leader": { id: "BADGE_HOURS_DEFENDED", order: 18, category: "Battle" },
      "Hoenn": { id: "BADGE_POKEDEX_ENTRIES_GEN3", order: 19, category: "Pokedex" },
      "Pokémon Ranger": { id: "BADGE_CHALLENGE_QUESTS", order: 20, category: "Standard" },
      "Idol": { id: "BADGE_MAX_LEVEL_FRIENDS", order: 21, category: "Standard" },
      "Gentleman": { id: "BADGE_TRADING", order: 22, category: "Standard" },
      "Pilot": { id: "BADGE_TRADING_DISTANCE", order: 23, category: "Standard" },
      "Sinnoh": { id: "BADGE_POKEDEX_ENTRIES_GEN4", order: 24, category: "Pokedex" },
      "Great League Veteran": { id: "BADGE_GREAT_LEAGUE", order: 25, category: "Battle" },
      "Ultra League Veteran": { id: "BADGE_ULTRA_LEAGUE", order: 26, category: "Battle" },
      "Master League Veteran": { id: "BADGE_MASTER_LEAGUE", order: 27, category: "Battle" },
      "Cameraman": { id: "BADGE_PHOTOBOMB", order: 28, category: "Standard" },
      "Unova": { id: "BADGE_POKEDEX_ENTRIES_GEN5", order: 29, category: "Pokedex" },
      "Purifier": { id: "BADGE_POKEMON_PURIFIED", order: 30, category: "Standard" },
      "Hero": { id: "BADGE_ROCKET_GRUNTS_DEFEATED", order: 31, category: "Battle" },
      "Ultra Hero": { id: "BADGE_ROCKET_GIOVANNI_DEFEATED", order: 32, category: "Battle" },
      "Best Buddy": { id: "BADGE_BUDDY_BEST", order: 33, category: "Standard" },
      "Wayfarer": { id: "BADGE_WAYFARER", order: 34, category: "Standard" },
      "Kalos": { id: "BADGE_POKEDEX_ENTRIES_GEN6", order: 35, category: "Pokedex" },
      "Alola": { id: "BADGE_POKEDEX_ENTRIES_GEN7", order: 36, category: "Pokedex" },
      "Galar": { id: "BADGE_POKEDEX_ENTRIES_GEN8", order: 37, category: "Pokedex" },
      "Hisui": { id: "BADGE_POKEDEX_ENTRIES_GEN8A", order: 38, category: "Pokedex" },
      "Triathlete": { id: "BADGE_7_DAY_STREAKS", order: 39, category: "Standard" },
      "Rising Star": { id: "BADGE_UNIQUE_RAID_BOSSES_DEFEATED", order: 40, category: "Battle" },
      "Rising Star Duo": { id: "BADGE_RAIDS_WITH_FRIENDS", order: 41, category: "Battle" },
      "Picnicker": { id: "BADGE_POKEMON_CAUGHT_AT_YOUR_LURES", order: 42, category: "Standard" },
      "Successor": { id: "BADGE_TOTAL_MEGA_EVOS", order: 43, category: "Standard" },
      "Mega Evolution Guru": { id: "BADGE_UNIQUE_MEGA_EVOS", order: 44, category: "Standard" },
      "Friend Finder": { id: "BADGE_TRAINERS_REFERRED", order: 45, category: "Standard" },
      "Raid Expert": { id: "BADGE_RAID_BATTLE_STAT", order: 46, category: "Battle" },
      "Tiny Pokémon Collector": { id: "BADGE_CAPTURE_SMALL_POKEMON", order: 47, category: "Standard" },
      "Jumbo Pokémon Collector": { id: "BADGE_CAPTURE_LARGE_POKEMON", order: 48, category: "Standard" },
      "Vivillon Collector": { id: "BADGE_BUTTERFLY_COLLECTOR", order: 49, category: "Standard" },
      "Expert Navigator": { id: "BADGE_TOTAL_ROUTE_PLAY", order: 50, category: "Standard" },
      "Paldea": { id: "BADGE_POKEDEX_ENTRIES_GEN9", order: 51, category: "Pokedex" },
      "Showcase Star": { id: "BADGE_MAX_SIZE_FIRST_PLACE_WIN", order: 52, category: "Standard" },
      "Community Member": { id: "BADGE_CHECK_INS", order: 53, category: "Standard" },
      "Life of the Party": { id: "BADGE_PARTY_CHALLENGES_COMPLETED", order: 54, category: "Standard" },
      "Bug Catcher": { id: "BADGE_TYPE_BUG", order: 55, category: "Type", typeOrder: 12 },
      "Delinquent": { id: "BADGE_TYPE_DARK", order: 56, category: "Type", typeOrder: 18 },
      "Dragon Tamer": { id: "BADGE_TYPE_DRAGON", order: 57, category: "Type", typeOrder: 16 },
      "Rocker": { id: "BADGE_TYPE_ELECTRIC", order: 58, category: "Type", typeOrder: 5 },
      "Fairy-Tale Girl": { id: "BADGE_TYPE_FAIRY", order: 59, category: "Type", typeOrder: 17 },
      "Black Belt": { id: "BADGE_TYPE_FIGHTING", order: 60, category: "Type", typeOrder: 7 },
      "Kindler": { id: "BADGE_TYPE_FIRE", order: 61, category: "Type", typeOrder: 2 },
      "Bird Keeper": { id: "BADGE_TYPE_FLYING", order: 62, category: "Type", typeOrder: 9 },
      "Hex Maniac": { id: "BADGE_TYPE_GHOST", order: 63, category: "Type", typeOrder: 13 },
      "Gardener": { id: "BADGE_TYPE_GRASS", order: 64, category: "Type", typeOrder: 4 },
      "Ruin Maniac": { id: "BADGE_TYPE_GROUND", order: 65, category: "Type", typeOrder: 8 },
      "Skier": { id: "BADGE_TYPE_ICE", order: 66, category: "Type", typeOrder: 6 },
      "Schoolkid": { id: "BADGE_TYPE_NORMAL", order: 67, category: "Type", typeOrder: 1 },
      "Punk Girl": { id: "BADGE_TYPE_POISON", order: 68, category: "Type", typeOrder: 10 },
      "Psychic": { id: "BADGE_TYPE_PSYCHIC", order: 69, category: "Type", typeOrder: 11 },
      "Hiker": { id: "BADGE_TYPE_ROCK", order: 70, category: "Type", typeOrder: 14 },
      "Rail Staff": { id: "BADGE_TYPE_STEEL", order: 71, category: "Type", typeOrder: 15 },
      "Swimmer": { id: "BADGE_TYPE_WATER", order: 72, category: "Type", typeOrder: 3 }
    };
    const FALLBACK_SORT_ORDER = 1000;

    const MEDALS = [
      { name: "Jogger", category: "Activity", task: "Kilometers walked", targets: [10, 100, 1000, 10000] },
      { name: "Collector", category: "Activity", task: "Pokémon caught", targets: [30, 500, 2000, 50000] },
      { name: "Scientist", category: "Activity", task: "Pokémon evolved", targets: [3, 20, 200, 2000] },
      { name: "Breeder", category: "Activity", task: "Eggs hatched", targets: [10, 100, 500, 2500] },
      { name: "Backpacker", category: "Activity", task: "PokéStops visited", targets: [100, 1000, 2000, 50000] },
      { name: "Sightseer", category: "Activity", task: "Unique PokéStops visited", targets: [10, 100, 1000, 2000] },
      { name: "Fisher", category: "Activity", task: "Big Magikarp caught", targets: [3, 50, 300, 1000] },
      { name: "Youngster", category: "Activity", task: "Tiny Rattata caught", targets: [3, 50, 300, 1000] },
      { name: "Pikachu Fan", category: "Activity", task: "Pikachu caught", targets: [3, 50, 300, 1000] },
      { name: "Tiny Pokémon Collector", category: "Activity", task: "XXS Pokémon caught", targets: [5, 25, 100, 500] },
      { name: "Jumbo Pokémon Collector", category: "Activity", task: "XXL Pokémon caught", targets: [5, 25, 100, 500] },
      { name: "Vivillon Collector", category: "Activity", task: "Vivillon patterns caught", targets: [1, 5, 10, 18] },
      { name: "Pokémon Ranger", category: "Activity", task: "Field Research tasks completed", targets: [10, 100, 1000, 2500] },
      { name: "Berry Master", category: "Activity", task: "Berries fed to Pokémon at Gyms", targets: [10, 100, 1000, 15000] },
      { name: "Gym Leader", category: "Activity", task: "Hours defending Gyms", targets: [10, 100, 1000, 15000] },
      { name: "Gentleman", category: "Activity", task: "Pokémon traded", targets: [10, 100, 1000, 2500] },
      { name: "Pilot", category: "Activity", task: "Kilometers of trade distance", targets: [1000, 100000, 1000000, 10000000] },
      { name: "Idol", category: "Activity", task: "Best Friends made", targets: [1, 2, 3, 20] },
      { name: "Best Buddy", category: "Activity", task: "Best Buddy Pokémon", targets: [1, 10, 100, 200] },
      { name: "Friend Finder", category: "Activity", task: "Trainers referred", targets: [1, 10, 20, 50] },
      { name: "Life of the Party", category: "Activity", task: "Party Challenges completed", targets: [10, 50, 100, 200] },
      { name: "Cameraman", category: "Activity", task: "Surprise encounters in snapshots", targets: [10, 50, 200, 400] },
      { name: "Purifier", category: "Activity", task: "Shadow Pokémon purified", targets: [5, 50, 500, 1000] },
      { name: "Successor", category: "Activity", task: "Mega Evolutions", targets: [1, 50, 500, 1000] },
      { name: "Mega Evolution Guru", category: "Activity", task: "Unique Pokémon Mega Evolved", targets: [1, 24, 36, 46] },
      { name: "Unown", category: "Activity", task: "Unown forms caught", targets: [3, 10, 26, 28] },
      { name: "Picnicker", category: "Activity", task: "Pokémon caught by others at your Lures", targets: [5, 25, 500, 2500] },
      { name: "Expert Navigator", category: "Activity", task: "Routes completed", targets: [10, 50, 200, 600] },
      { name: "Triathlete", category: "Activity", task: "7-day streaks completed", targets: [1, 10, 50, 100] },
      { name: "Showcase Star", category: "Activity", task: "PokéStop Showcases won", targets: [1, 10, 50, 100] },
      { name: "Wayfarer", category: "Activity", task: "Wayfarer agreements", targets: [50, 500, 1000, 1500] },
      { name: "Community Member", category: "Activity", task: "Community Ambassador meetup check-ins", targets: [1, 20, 50, 100] },

      { name: "Battle Girl", category: "Battle", task: "Gym battles won", targets: [10, 100, 1000, 4000] },
      { name: "Ace Trainer", category: "Battle", task: "Team Leader battles won", targets: [10, 100, 1000, 2000] },
      { name: "Champion", category: "Battle", task: "Raids won", targets: [10, 100, 1000, 2000] },
      { name: "Rising Star", category: "Battle", task: "Unique raid bosses defeated", targets: [2, 10, 50, 150] },
      { name: "Rising Star Duo", category: "Battle", task: "Raids won with a friend", targets: [10, 100, 1000, 2000] },
      { name: "Raid Expert", category: "Battle", task: "Raid achievements earned", targets: [1, 50, 200, 500] },
      { name: "Battle Legend", category: "Battle", task: "Legendary raids won", targets: [10, 100, 1000, 2000] },
      { name: "Hero", category: "Battle", task: "Team GO Rocket Grunts defeated", targets: [10, 100, 1000, 2000] },
      { name: "Ultra Hero", category: "Battle", task: "Times Giovanni defeated", targets: [1, 5, 20, 50] },
      { name: "Great League Veteran", category: "Battle", task: "Great League battles won", targets: [5, 50, 200, 1000] },
      { name: "Ultra League Veteran", category: "Battle", task: "Ultra League battles won", targets: [5, 50, 200, 1000] },
      { name: "Master League Veteran", category: "Battle", task: "Master League battles won", targets: [5, 50, 200, 1000] },

      { name: "Kanto", category: "Pokédex", task: "Kanto Pokémon registered", targets: [5, 50, 100, 151] },
      { name: "Johto", category: "Pokédex", task: "Johto Pokémon registered", targets: [5, 30, 70, 100] },
      { name: "Hoenn", category: "Pokédex", task: "Hoenn Pokémon registered", targets: [5, 40, 90, 135] },
      { name: "Sinnoh", category: "Pokédex", task: "Sinnoh Pokémon registered", targets: [5, 30, 80, 107] },
      { name: "Unova", category: "Pokédex", task: "Unova Pokémon registered", targets: [5, 50, 100, 156] },
      { name: "Kalos", category: "Pokédex", task: "Kalos Pokémon registered", targets: [5, 25, 50, 72] },
      { name: "Alola", category: "Pokédex", task: "Alola Pokémon registered", targets: [5, 25, 50, 86] },
      { name: "Galar", category: "Pokédex", task: "Galar Pokémon registered", targets: [5, 25, 50, 89] },
      { name: "Hisui", category: "Pokédex", task: "Hisui Pokémon registered", targets: [1, 3, 5, 7] },
      { name: "Paldea", category: "Pokédex", task: "Paldea Pokémon registered", targets: [5, 30, 80, 103] },

      { name: "Schoolkid", category: "Type", task: "Normal-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Kindler", category: "Type", task: "Fire-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Swimmer", category: "Type", task: "Water-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Gardener", category: "Type", task: "Grass-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Rocker", category: "Type", task: "Electric-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Skier", category: "Type", task: "Ice-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Black Belt", category: "Type", task: "Fighting-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Punk Girl", category: "Type", task: "Poison-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Ruin Maniac", category: "Type", task: "Ground-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Bird Keeper", category: "Type", task: "Flying-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Psychic", category: "Type", task: "Psychic-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Bug Catcher", category: "Type", task: "Bug-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Hiker", category: "Type", task: "Rock-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Hex Maniac", category: "Type", task: "Ghost-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Dragon Tamer", category: "Type", task: "Dragon-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Delinquent", category: "Type", task: "Dark-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Fairy-Tale Girl", category: "Type", task: "Fairy-type Pokémon caught", targets: [10, 50, 200, 2500] },
      { name: "Rail Staff", category: "Type", task: "Steel-type Pokémon caught", targets: [10, 50, 200, 2500] }
    ]
      .map((medal) => {
        const metadata = MEDAL_GAME_MASTER[medal.name] || {
          id: `UNKNOWN_${medal.name.toUpperCase().replace(/[^A-Z0-9]+/g, "_")}`,
          order: FALLBACK_SORT_ORDER,
          category: medal.category === "Type" ? "Type" : "Standard"
        };
        const stableIndex = Number.isSafeInteger(metadata.order) ? metadata.order : FALLBACK_SORT_ORDER;
        return {
          ...medal,
          gameMasterId: metadata.id,
          gameMasterOrder: stableIndex,
          gameMasterCategory: metadata.category,
          typeOrder: Number.isSafeInteger(metadata.typeOrder) ? metadata.typeOrder : stableIndex,
          id: `${stableIndex}-${medal.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
        };
      })
      .sort((a, b) => a.gameMasterOrder - b.gameMasterOrder);

    const STORAGE_KEY = "pokemon-go-medal-tracker-v1";
    const tiers = ["Bronze", "Silver", "Gold", "Platinum"];
    const grid = document.getElementById("medal-grid");
    const searchInput = document.getElementById("search-input");
    const categoryFilter = document.getElementById("category-filter");
    const favoritesFilter = document.getElementById("favorites-filter");
    const toast = document.getElementById("toast");
    const languageSelect = document.getElementById("language-select");
    const mobileLanguageSelect = document.getElementById("mobile-language-select");
    const settingsToggle = document.getElementById("settings-toggle");
    const settingsPopover = document.getElementById("settings-popover");
    const LANGUAGE_STORAGE_KEY = "pokemon-go-medal-tracker-language";
    let language = localStorage.getItem(LANGUAGE_STORAGE_KEY) === "de" ? "de" : "en";
    const state = readSavedState();
    let toastTimer;
    let unlockedMedalId = null;
    let allSlidersUnlocked = false;
    let medalOrder = [];

    function readSavedState() {
      try {
        const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        return parsed && typeof parsed === "object" && parsed.medals && typeof parsed.medals === "object"
          ? parsed.medals
          : {};
      } catch (error) {
        console.error("Could not read the saved medal progress.", error);
        return {};
      }
    }

    function entryFor(id) {
      const saved = state[id];
      return {
        progress: Number.isSafeInteger(saved && saved.progress) && saved.progress >= 0 ? saved.progress : 0,
        favorite: Boolean(saved && saved.favorite)
      };
    }

    const medalsBySaveKey = new Map();
    const medalIdBySlug = new Map();
    for (const medal of MEDALS) {
      medalsBySaveKey.set(medal.id, medal);
      medalsBySaveKey.set(medal.name, medal);
      medalIdBySlug.set(medal.id.replace(/^\d+-/, ""), medal);
    }

    function medalForSaveKey(key) {
      const exact = medalsBySaveKey.get(key);
      if (exact) return exact;
      const slug = key.replace(/^\d+-/, "");
      return medalIdBySlug.get(slug) || null;
    }

    function legacyStateKeys(source) {
      return Object.keys(source).filter((key) => {
        const medal = medalForSaveKey(key);
        return medal && key !== medal.id;
      });
    }

    function persist() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, medals: state }));
        return true;
      } catch (error) {
        console.error("Could not save medal progress to this browser.", error);
        showToast("Could not save. Check this browser's storage settings.");
        return false;
      }
    }

    function migrateLegacyLocalSave() {
      const oldKeys = legacyStateKeys(state);
      if (!oldKeys.length) return;
      const message = language === "de"
        ? "Ein gespeicherter Spielstand aus dem alten Tracker-Format wurde gefunden. Jetzt auf das neue Format aktualisieren? Die alten Einträge werden nach erfolgreicher Speicherung entfernt."
        : "A saved game from the old tracker format was found. Update it to the new format now? Old entries will be removed after the new save succeeds.";
      if (!window.confirm(message)) return;

      for (const key of oldKeys) {
        const medal = medalForSaveKey(key);
        if (!Object.prototype.hasOwnProperty.call(state, medal.id)) {
          state[medal.id] = state[key];
        }
        delete state[key];
      }
      if (persist()) {
        updateMedalOrder();
        render();
        showToast(language === "de" ? "Alter Spielstand wurde aktualisiert." : "Legacy save updated.");
      }
    }

    function normalizeSaveRecords(records) {
      const normalized = {};
      let legacy = false;
      for (const medal of MEDALS) {
        const item = records[medal.id];
        if (item === undefined) continue;
        if (!item || typeof item !== "object" || !Number.isSafeInteger(item.progress) || item.progress < 0 || typeof item.favorite !== "boolean") {
          throw new Error(`Invalid medal data for ${medal.name}.`);
        }
        normalized[medal.id] = { progress: item.progress, favorite: item.favorite };
      }
      for (const [key, item] of Object.entries(records)) {
        const medal = medalForSaveKey(key);
        if (!medal || key === medal.id || normalized[medal.id]) continue;
        if (!item || typeof item !== "object" || !Number.isSafeInteger(item.progress) || item.progress < 0 || typeof item.favorite !== "boolean") {
          throw new Error(`Invalid legacy medal data for ${medal.name}.`);
        }
        normalized[medal.id] = { progress: item.progress, favorite: item.favorite };
        legacy = true;
      }
      return { medals: normalized, legacy };
    }

    function getTier(progress, targets) {
      let tierIndex = -1;
      for (let i = 0; i < targets.length; i += 1) {
        if (progress >= targets[i]) tierIndex = i;
      }
      return tierIndex;
    }

    function formatNumber(value) {
      return new Intl.NumberFormat(language === "de" ? "de-DE" : "en-US").format(value);
    }

    function text(key) {
      return UI_TEXT[language][key];
    }

    function localizedName(medal) {
      return language === "de"
        ? (MEDAL_NAMES_DE[medal.name] || medal.name)
        : (MEDAL_NAMES_EN[medal.name] || medal.name);
    }

    function localizedTask(medal) {
      if (language !== "de") return medal.task;
      return MEDAL_TASKS_DE[medal.name] || medal.task;
    }

    function tierName(tier) {
      if (tier === "Bronze") return text("bronze");
      if (tier === "Silver") return text("silver");
      if (tier === "Gold") return text("gold");
      if (tier === "Platinum") return text("platinumTier");
      return tier;
    }

    function completionRatio(medal, progress = entryFor(medal.id).progress) {
      return Math.min(progress, medal.targets[3]) / medal.targets[3];
    }

    function medalImagePath(medal, tierIndex) {
      const imageTier = tierIndex < 0 ? "shadow" : tiers[tierIndex].toLowerCase();
      return `img/medals/${medal.id}_${imageTier}.png`;
    }

    function updateMedalOrder() {
      medalOrder = [...MEDALS].sort((a, b) => {
        const aIsType = a.gameMasterCategory === "Type";
        const bIsType = b.gameMasterCategory === "Type";
        if (aIsType !== bIsType) return aIsType ? 1 : -1;

        const tierDifference = getTier(entryFor(b.id).progress, b.targets)
          - getTier(entryFor(a.id).progress, a.targets);
        if (tierDifference) return tierDifference;

        const aOrder = aIsType ? a.typeOrder : a.gameMasterOrder;
        const bOrder = bIsType ? b.typeOrder : b.gameMasterOrder;
        return aOrder - bOrder
          || localizedName(a).localeCompare(localizedName(b), language === "de" ? "de" : "en");
      });
    }

    function renderCard(medal) {
      const entry = entryFor(medal.id);
      const tierIndex = getTier(entry.progress, medal.targets);
      const nextIndex = tierIndex + 1;
      const tier = tierIndex < 0 ? "None" : tiers[tierIndex];
      const nextText = nextIndex >= tiers.length
        ? text("allTiers")
        : `${text("next")} <strong>${tierName(tiers[nextIndex])}</strong> ${formatNumber(medal.targets[nextIndex])}`;
      const sliderMax = Math.max(entry.progress, medal.targets[3]);
      const sliderPercent = completionRatio(medal, entry.progress) * 100;
      const sliderUnlocked = allSlidersUnlocked || unlockedMedalId === medal.id;
      const safeName = escapeHtml(localizedName(medal));
      const safeTask = escapeHtml(localizedTask(medal));
      const safeImage = escapeHtml(medalImagePath(medal, tierIndex));
      const imageAlt = escapeHtml(`${tier === "None" ? text("noTier") : tierName(tier)} ${localizedName(medal)}`);

      return `<article class="medal-card${entry.favorite ? " is-favorite" : ""}" data-id="${medal.id}">
        <button class="favorite${entry.favorite ? " active" : ""}" type="button" aria-label="${entry.favorite ? text("removeFavorite") : text("addFavorite")} ${safeName}" aria-pressed="${entry.favorite}" title="${entry.favorite ? text("removeFavorite") : text("addFavorite")}">${entry.favorite ? "★" : "☆"}</button>
        <button class="slider-lock" type="button" aria-label="${sliderUnlocked ? "Lock" : "Unlock"} ${safeName} progress slider" aria-pressed="${sliderUnlocked}" title="${sliderUnlocked ? "Lock" : "Unlock"} progress slider">${sliderUnlocked ? "🔓" : "🔒"}</button>
        <div class="card-head">
          <img class="medal-icon" src="${safeImage}" data-tier="${tier}" alt="${imageAlt}" width="52" height="52" loading="lazy" decoding="async">
          <div class="card-title"><h2 title="${safeName}" data-tier="${tier}">${safeName}</h2><p>${safeTask}</p></div>
        </div>
        <div class="tier-row"><span class="tier-pill" data-tier="${tier}">${tier === "None" ? text("noTier") : tierName(tier)}</span><span class="next-target">${nextText}</span></div>
        <label class="sr-only" for="progress-${medal.id}">${safeName} progress slider</label>
        <input class="progress-slider" id="progress-${medal.id}" type="range" min="0" max="${sliderMax}" step="1" value="${entry.progress}" style="--progress:${sliderPercent}%" data-tier="${tier}" aria-label="${safeName} progress" aria-valuemin="0" aria-valuemax="${sliderMax}" aria-valuenow="${entry.progress}" ${sliderUnlocked ? "" : "disabled"}>
        <div class="counter"><span class="counter-label">${text("current")}</span>
          <div class="counter-controls">
            <button class="step decrement" type="button" aria-label="Decrease ${safeName} progress" ${entry.progress === 0 ? "disabled" : ""}>−</button>
            <label class="sr-only" for="count-${medal.id}">${safeName} current progress</label>
            <input class="count-input" id="count-${medal.id}" type="number" min="0" step="1" inputmode="numeric" value="${entry.progress}" aria-label="${safeName} current progress">
            <button class="step increment" type="button" aria-label="Increase ${safeName} progress">+</button>
          </div>
        </div>
        <div class="tier-action">
          <button class="card-reset" type="button" aria-label="${text("reset")} ${safeName}" title="${text("reset")} ${safeName}" ${entry.progress === 0 ? "disabled" : ""}>↺ ${text("reset")}</button>
          <button class="tier-up" type="button" aria-label="${nextIndex >= tiers.length ? `${safeName} ${text("maxTier")}` : `Set ${safeName} ${tierName(tiers[nextIndex])} (${formatNumber(medal.targets[nextIndex])})`}" ${nextIndex >= tiers.length ? "disabled" : ""}>${nextIndex >= tiers.length ? text("maxTier") : `${text("reach")} ${tierName(tiers[nextIndex])}`}</button>
        </div>
      </article>`;
    }

    function escapeHtml(value) {
      return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      })[character]);
    }

    function render() {
      const query = searchInput.value.trim().toLocaleLowerCase();
      const category = categoryFilter.value;
      const onlyFavorites = favoritesFilter.checked;
      const visible = medalOrder.filter((medal) => {
        const entry = entryFor(medal.id);
        return (category === "all" || medal.category === category)
          && (!onlyFavorites || entry.favorite)
          && (!query || `${localizedName(medal)} ${localizedTask(medal)} ${medal.category}`.toLocaleLowerCase().includes(query));
      });

      grid.innerHTML = visible.length
        ? visible.map(renderCard).join("")
        : `<div class="empty-state"><strong>${text("noMedals")}</strong>${text("tryFilter")}</div>`;
      document.getElementById("results-count").innerHTML =
        `<strong>${formatNumber(visible.length)}</strong> ${text("of")} ${formatNumber(MEDALS.length)} ${language === "de" ? "Medaillen" : "medals"}`;

      const started = MEDALS.filter((medal) => entryFor(medal.id).progress > 0).length;
      const platinum = MEDALS.filter((medal) => getTier(entryFor(medal.id).progress, medal.targets) === 3).length;
      const favoriteCount = MEDALS.filter((medal) => entryFor(medal.id).favorite).length;
      document.getElementById("total-count").textContent = `${started} / ${MEDALS.length}`;
      document.getElementById("platinum-count").textContent = formatNumber(platinum);
      document.getElementById("favorite-count").textContent = formatNumber(favoriteCount);
    }

    function updateProgress(id, value) {
      const parsed = Number(value);
      if (!Number.isSafeInteger(parsed) || parsed < 0) {
        showToast("Enter a whole number of 0 or more.");
        render();
        return;
      }
      state[id] = { ...entryFor(id), progress: parsed };
      persist();
      updateMedalOrder();
      render();
    }

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add("show");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
    }

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      const card = button.closest(".medal-card");
      if (!card) return;
      const medal = MEDALS.find((item) => item.id === card.dataset.id);
      if (!medal) return;
      const entry = entryFor(medal.id);

      if (button.classList.contains("favorite")) {
        state[medal.id] = { ...entry, favorite: !entry.favorite };
        persist();
        render();
      } else if (button.classList.contains("increment")) {
        updateProgress(medal.id, entry.progress + 1);
      } else if (button.classList.contains("decrement")) {
        updateProgress(medal.id, Math.max(0, entry.progress - 1));
      } else if (button.classList.contains("card-reset")) {
        if (window.confirm(`Reset ${medal.name} progress?`)) updateProgress(medal.id, 0);
      } else if (button.classList.contains("tier-up")) {
        const tierIndex = getTier(entry.progress, medal.targets) + 1;
        if (tierIndex < tiers.length) updateProgress(medal.id, medal.targets[tierIndex]);
      } else if (button.classList.contains("slider-lock")) {
        if (allSlidersUnlocked) allSlidersUnlocked = false;
        unlockedMedalId = unlockedMedalId === medal.id ? null : medal.id;
        updateUnlockButton();
        render();
      }
    });

    grid.addEventListener("input", (event) => {
      if (event.target.classList.contains("progress-slider")) {
        const slider = event.target;
        const card = slider.closest(".medal-card");
        const countInput = card && card.querySelector(".count-input");
        if (countInput) countInput.value = slider.value;
        slider.style.setProperty("--progress", `${(Number(slider.value) / Number(slider.max)) * 100}%`);
        slider.setAttribute("aria-valuenow", slider.value);
      }
    });
    grid.addEventListener("change", (event) => {
      if (event.target.classList.contains("progress-slider")) {
        const card = event.target.closest(".medal-card");
        if (card) {
          const sliderId = event.target.id;
          updateProgress(card.dataset.id, event.target.value);
          const updatedSlider = document.getElementById(sliderId);
          if (updatedSlider && !updatedSlider.disabled) updatedSlider.focus();
        }
      }
    });
    grid.addEventListener("change", (event) => {
      if (event.target.classList.contains("count-input")) {
        const card = event.target.closest(".medal-card");
        if (card) updateProgress(card.dataset.id, event.target.value);
      }
    });
    grid.addEventListener("keydown", (event) => {
      if (event.target.classList.contains("count-input") && event.key === "Enter") {
        event.preventDefault();
        event.target.blur();
      }
    });
    searchInput.addEventListener("input", () => {
      languageSelect.value = language;
      applyLanguageUI();
      updateMedalOrder();
      render();
    });
    categoryFilter.addEventListener("change", render);
    favoritesFilter.addEventListener("change", render);

    function applyLanguageUI() {
      languageSelect.value = language;
      mobileLanguageSelect.value = language;
      document.documentElement.lang = language;
      if (document.body.dataset.tool !== "home" && document.body.dataset.tool !== "pokedex") {
        document.title = language === "de" ? "Medaillentracker — Pokémon GO" : "Medal Tracker — Pokémon GO";
      }
      document.getElementById("hero-eyebrow").textContent = text("eyebrow");
      document.getElementById("page-title").textContent = text("title");
      document.getElementById("hero-subtitle").textContent = text("subtitle");
      searchInput.placeholder = text("search");
      document.getElementById("category-all").textContent = text("allCategories");
      document.getElementById("category-activity").textContent = text("activity");
      document.getElementById("category-battle").textContent = text("battle");
      document.getElementById("category-pokedex").textContent = text("pokedex");
      document.getElementById("category-type").textContent = text("type");
      favoritesFilter.nextElementSibling.textContent = `★ ${text("favorites")}`;
      const statLabels = document.querySelectorAll(".stat span");
      statLabels[0].textContent = text("medalsStarted");
      statLabels[1].textContent = text("platinum");
      statLabels[2].textContent = language === "de" ? "Favoriten" : "Favorites";
      document.querySelector(".footer").textContent = language === "de"
        ? "Der Fortschritt wird lokal in deinem Browser gespeichert und ist nicht mit deinem Pokémon-GO-Konto verbunden. Exportiere eine Sicherungsdatei, um ein Backup zu behalten oder auf ein anderes Gerät zu wechseln."
        : "Progress is stored locally in your browser and is not connected to your Pokémon GO account. Export a save file to keep a backup or move it to another device.";
      document.getElementById("settings-language-label").textContent = language === "de" ? "Sprache" : "Language";
      settingsPopover.querySelector('[data-setting-action="export"]').textContent = language === "de" ? "⇧ Exportieren" : "⇧ Export";
      settingsPopover.querySelector('[data-setting-action="import"]').textContent = language === "de" ? "⇩ Importieren" : "⇩ Import";
      settingsPopover.querySelector('[data-setting-action="reset"]').textContent = language === "de" ? "↺ Zurücksetzen" : "↺ Reset";
    }

    function setLanguage(nextLanguage) {
      language = nextLanguage === "de" ? "de" : "en";
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
      window.dispatchEvent(new CustomEvent("app-language-change", { detail: { language } }));
      applyLanguageUI();
      updateMedalOrder();
      render();
    }

    languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));
    mobileLanguageSelect.addEventListener("change", () => setLanguage(mobileLanguageSelect.value));

    function closeSettings() {
      settingsPopover.hidden = true;
      settingsToggle.setAttribute("aria-expanded", "false");
      settingsToggle.setAttribute("aria-label", "Open settings");
    }

    settingsToggle.addEventListener("click", () => {
      const willOpen = settingsPopover.hidden;
      settingsPopover.hidden = !willOpen;
      settingsToggle.setAttribute("aria-expanded", String(willOpen));
      settingsToggle.setAttribute("aria-label", willOpen ? "Close settings" : "Open settings");
    });

    settingsPopover.addEventListener("click", (event) => {
      const button = event.target.closest("[data-setting-action]");
      if (!button) return;
      const action = button.dataset.settingAction;
      document.getElementById(`${action}-button`).click();
      closeSettings();
    });

    document.addEventListener("click", (event) => {
      if (!settingsPopover.hidden && !event.target.closest(".settings-popover") && !event.target.closest("#settings-toggle")) {
        closeSettings();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !settingsPopover.hidden) closeSettings();
    });

    function updateUnlockButton() {
      const button = document.getElementById("unlock-all-button");
      button.setAttribute("aria-pressed", allSlidersUnlocked);
      button.innerHTML = `${allSlidersUnlocked ? "🔓" : "🔒"} <span class="word">${allSlidersUnlocked ? "Lock all" : "Unlock all"}</span>`;
      button.title = `${allSlidersUnlocked ? "Lock" : "Unlock"} all medal progress sliders`;
    }

    document.getElementById("unlock-all-button").addEventListener("click", () => {
      allSlidersUnlocked = !allSlidersUnlocked;
      unlockedMedalId = null;
      updateUnlockButton();
      render();
    });

    document.getElementById("export-button").addEventListener("click", () => {
      const backup = {
        app: "pokemon-go-medal-tracker",
        version: 1,
        exportedAt: new Date().toISOString(),
        medals: Object.fromEntries(MEDALS.map((medal) => [medal.id, entryFor(medal.id)]))
      };
      const file = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(file);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `pokemon-go-medals-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      showToast("Medal save exported.");
    });

    const importInput = document.getElementById("import-file");
    document.getElementById("import-button").addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", async () => {
      const file = importInput.files && importInput.files[0];
      if (!file) return;
      try {
        const imported = JSON.parse(await file.text());
        if (!imported || typeof imported !== "object" || !imported.medals || typeof imported.medals !== "object" || Array.isArray(imported.medals)) {
          throw new Error("This file is not a valid medal save.");
        }
        const { medals: nextState, legacy } = normalizeSaveRecords(imported.medals);
        if (Object.keys(imported.medals).length && !Object.keys(nextState).length) {
          throw new Error("No recognized medals were found in this save.");
        }
        if (legacy) {
          const legacyMessage = language === "de"
            ? "Diese Datei enthält einen Legacy-Spielstand aus dem alten Tracker-Format. Die Medaillen werden in das neue Format übertragen. Möchtest du fortfahren?"
            : "This file contains a legacy save from the old tracker format. Its medal progress will be converted to the new format. Continue?";
          if (!window.confirm(legacyMessage)) return;
        }
        const replaceMessage = language === "de"
          ? "Diesen Spielstand importieren und die aktuell im Browser gespeicherten Medaillendaten ersetzen?"
          : "Import this save and replace the medal data currently stored in this browser?";
        if (!window.confirm(replaceMessage)) return;
        for (const id of Object.keys(state)) delete state[id];
        Object.assign(state, nextState);
        persist();
        updateMedalOrder();
        render();
        showToast("Medal save imported.");
      } catch (error) {
        console.error("Could not import medal save.", error);
        window.alert(error instanceof SyntaxError ? "That file is not valid JSON." : error.message || "Could not import this save.");
      } finally {
        importInput.value = "";
      }
    });

    document.getElementById("reset-button").addEventListener("click", () => {
      if (!window.confirm("Reset all medal progress and favorites? This cannot be undone unless you exported a backup.")) return;
      for (const id of Object.keys(state)) delete state[id];
      persist();
      updateMedalOrder();
      render();
      showToast("All medal progress reset.");
    });

    languageSelect.value = language;
    applyLanguageUI();
    migrateLegacyLocalSave();
    updateMedalOrder();
    render();
