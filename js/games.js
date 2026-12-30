/*
 * The games with a full section, in the order shown.
 *
 * id           used in links (bearsarile.github.io/#potion-punch-2) and for the section's colours in css/styles.css
 * facts        label and value pairs
 * built        what you worked on, one line each; leave [] to hide the list
 * links        store pages; leave [] if there are none
 * availability optional line for a game that can no longer be played
 * screenshots  file names inside assets/<id>/, with a description of each; leave [] if there are none
 * size         width and height of the screenshots in pixels, the same for all of a game's screenshots
 */
const GAMES = [
  {
    id: "spongebob-bubblepop",
    title: "SpongeBob: Bubble Pop F.U.N.",
    summary: "A bubble shooter released on Android and iOS through Netflix, where SpongeBob saves Bikini Bottom from the Flying Dutchman's curse.",
    facts: [
      ["Role", "Project Lead Software Engineer"],
      ["Years", "2024 to 2025"],
      ["Studio", "Tic Toc Games"],
      ["Publisher", "Netflix"],
      ["Tools", "Unity, C#, Jenkins"],
    ],
    built: ["Led engineering through development and post-release updates"],
    links: [],
    availability: "The game left Netflix in July 2025.",
    size: [720, 1283],
    screenshots: [
      ["gameplay.webp", "A level in Squidward's house, with SpongeBob in karate gear aiming at the bubbles"],
      ["abilities.webp", "SpongeBob blowing a giant elephant bubble that pops the bubbles around it"],
      ["power-blast.webp", "A ring of lightning bursting across the bubble board"],
      ["outfits.webp", "The closet screen, with SpongeBob outfits to collect"],
      ["snail-rescue.webp", "Snails trapped in bubbles, waiting to be rescued"],
      ["dutchman.webp", "The Flying Dutchman casting his curse"],
    ],
  },
  {
    id: "potion-punch-2",
    title: "Potion Punch 2",
    summary: "A time management cooking game about running magical restaurants in a fantasy world.",
    facts: [
      ["Role", "Senior Engineer"],
      ["Years", "2018 to 2021"],
      ["Studio", "Monstronauts"],
      ["Tools", "Unity, C#, Odin Inspector"],
    ],
    built: [
      "One of two main programmers during development",
      "An extensive level editor, which let junior developers take over the game for live ops",
      "Tutorial and dialogue systems",
    ],
    links: [
      ["Google Play", "https://play.google.com/store/apps/details?id=com.monstronauts.potionpunch2"],
      ["App Store", "https://apps.apple.com/us/app/potion-punch-2/id1463550435"],
    ],
    size: [1280, 720],
    screenshots: [
      ["mix-potions.webp", "A witch serving potions to a counter of customers"],
      ["kitchen.webp", "A dessert kitchen with popsicles, sundaes and milkshakes to serve"],
      ["world-map.webp", "The world map, with shops to unlock"],
    ],
  },
  {
    id: "grave-mania-2",
    title: "Grave Mania: Pandemic Pandemonium",
    summary: "The sequel follows siblings Bonnie and Johnny Loca as they chase a zombie outbreak overseas, with match-3 chase scenes along the way.",
    facts: [
      ["Role", "Software Engineer"],
      ["Year", "2013"],
      ["Studio", "Anino Games"],
      ["Publisher", "Big Fish Games"],
      ["Tools", "Unity, C#"],
    ],
    built: [
      "Cutscene systems",
      "Performance optimization",
      "Visual polish and general bug fixing",
    ],
    links: [["Steam", "https://store.steampowered.com/app/514770/Grave_Mania_Pandemic_Pandemonium/"]],
    size: [1024, 768],
    screenshots: [
      ["parlor.webp", "A snowbound funeral parlor filled with zombie customers"],
      ["match-3.webp", "A match-3 chase scene"],
      ["world-map.webp", "The map of East Pandemic Docks"],
    ],
  },
  {
    id: "grave-mania",
    title: "Grave Mania: Undead Fever",
    summary: "A time management game about running a funeral parlor after the whole town turns into zombies.",
    facts: [
      ["Role", "Software Engineer"],
      ["Year", "2012"],
      ["Studio", "Anino Games"],
      ["Publisher", "Big Fish Games"],
      ["Tools", "Unity, C#"],
    ],
    built: [
      "Cutscene systems",
      "Performance optimization",
      "Visual polish and general bug fixing",
    ],
    links: [["Steam", "https://store.steampowered.com/app/465970/Grave_Mania_Undead_Fever/"]],
    size: [1024, 768],
    screenshots: [
      ["title-screen.webp", "The title screen, with Bonnie and Johnny Loca"],
      ["parlor.webp", "A funeral parlor level with zombies waiting to be treated"],
      ["align-the-bones.webp", "A minigame about lining up a zombie's bones"],
    ],
  },
];

/*
 * Smaller entries, shown without screenshots under "More projects".
 * credit is one line saying who made or published it, and with what.
 */
const MORE_PROJECTS = [
  {
    id: "uno-wild",
    title: "UNO Wild",
    summary: "A mobile take on UNO with extra action cards, jackpot spins and coins to loot from other players.",
    credit: "Tic Toc Games, published by Mattel",
    links: [
      ["Google Play", "https://play.google.com/store/apps/details?id=com.mattel.wild"],
      ["App Store", "https://apps.apple.com/ph/app/uno-wild/id6756633055"],
    ],
  },
  {
    id: "sproutle",
    title: "Sproutle",
    summary: "A match-3 puzzle game about collecting and raising magical pets.",
    credit: "Monstronauts, made in Unity",
    links: [["App Store", "https://apps.apple.com/us/app/sproutle/id1519741335"]],
  },
];
