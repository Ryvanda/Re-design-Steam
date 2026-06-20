export type GameData = {
  id: string;
  title: string;
  price: number;
  discount: number;
  image: string;
  tags: string[];
  os: string[];
  developer?: string;
  publisher?: string;
  releaseDate?: string;
  rating?: string;
  reviewCount?: string;
  longDescription?: string;
  dlcs?: { id: string; title: string; price: number; discount?: number }[];
  deluxeEdition?: { title: string; price: number; discount?: number };
  sysReqMin?: Record<string, string>;
  sysReqRec?: Record<string, string>;
};

export const FEATURED_GAMES: GameData[] = [
  {
    id: "elden-ring",
    title: "Elden Ring",
    price: 34.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    tags: ["Souls-like", "RPG", "Dark Fantasy", "Open-world"],
    os: ["windows", "mac"],
    developer: "FromSoftware Inc.",
    publisher: "FromSoftware Inc., Bandai Namco",
    releaseDate: "25 Feb 2022",
    rating: "Very Positive",
    reviewCount: "534,170 User Reviews",
    longDescription: "THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.",
    dlcs: [
      { id: "er-dlc1", title: "Shadow of the Erdtree", price: 39.99 },
      { id: "er-dlc2", title: "Elden Ring Soundtracks", price: 9.99, discount: 10 }
    ],
    deluxeEdition: {
      title: "Elden Ring Deluxe Edition",
      price: 79.99,
      discount: 10
    },
    sysReqMin: {
      os: "Windows 10",
      processor: "Intel Core i5-8400 | AMD Ryzen 3 3300X",
      memory: "12 GB RAM",
      graphics: "NVIDIA GeForce GTX 1060 3GB | AMD Radeon RX 580 4GB",
      storage: "60 GB available space"
    },
    sysReqRec: {
      os: "Windows 10/11",
      processor: "Intel Core i7-8700K | AMD Ryzen 5 3600X",
      memory: "16 GB RAM",
      graphics: "NVIDIA GeForce GTX 1070 8GB | AMD Radeon RX Vega 56 8GB",
      storage: "60 GB SSD available space"
    }
  },
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    price: 59.99,
    discount: 50,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
    tags: ["Cyberpunk", "Open World", "RPG", "Sci-fi"],
    os: ["windows"],
    developer: "CD PROJEKT RED",
    publisher: "CD PROJEKT RED",
    releaseDate: "10 Dec 2020",
    rating: "Very Positive",
    reviewCount: "650,210 User Reviews",
    longDescription: "Cyberpunk 2077 is an open-world, action-adventure RPG set in the megalopolis of Night City, where you play as a cyberpunk mercenary wrapped up in a do-or-die fight for survival."
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    price: 59.99,
    discount: 10,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg",
    tags: ["RPG", "Choices Matter", "Story Rich", "Turn-Based"],
    os: ["windows", "mac"],
    developer: "Larian Studios",
    publisher: "Larian Studios",
    releaseDate: "3 Aug 2023",
    rating: "Overwhelmingly Positive",
    reviewCount: "420,119 User Reviews",
    longDescription: "Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power."
  }
];

export const SPECIAL_OFFERS: GameData[] = [
  {
    id: "rdr2",
    title: "Red Dead Redemption 2",
    price: 59.99,
    discount: 67,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",
    tags: ["Action", "Adventure", "Open World", "Story Rich"],
    os: ["windows"],
    developer: "Rockstar Games",
    publisher: "Rockstar Games",
    releaseDate: "5 Dec 2019"
  },
  {
    id: "gta5",
    title: "Grand Theft Auto V",
    price: 39.99,
    discount: 63,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
    tags: ["Action", "Open World", "Multiplayer", "Crime"],
    os: ["windows"],
    developer: "Rockstar North",
    publisher: "Rockstar Games",
    releaseDate: "14 Apr 2015"
  },
  {
    id: "tlou1",
    title: "The Last of Us: Part I",
    price: 59.99,
    discount: 20,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1888590/header.jpg",
    tags: ["Story Rich", "Action", "Zombies", "Adventure"],
    os: ["windows"],
    developer: "Naughty Dog",
    publisher: "PlayStation Publishing",
    releaseDate: "28 Mar 2023"
  },
  {
    id: "iratus",
    title: "Iratus: Lord of the Dead",
    price: 29.99,
    discount: 85,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/807120/header.jpg",
    tags: ["Tactical", "Dark Fantasy", "Turn-Based", "Indie"],
    os: ["windows", "mac"],
    developer: "Unfrozen",
    publisher: "Daedalic Entertainment",
    releaseDate: "23 Apr 2020"
  },
  {
    id: "beyond-two-souls",
    title: "Beyond: Two Souls",
    price: 19.99,
    discount: 50,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/960710/header.jpg",
    tags: ["Choices Matter", "Story Rich", "Sci-fi", "Female Protagonist"],
    os: ["windows"],
    developer: "Quantic Dream",
    publisher: "Quantic Dream",
    releaseDate: "18 Jun 2020"
  }
];

export const WISHLIST_GAMES: GameData[] = [
  {
    id: "terraria",
    title: "Terraria",
    price: 9.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg",
    tags: ["Open World Survival Craft", "Sandbox", "Survival", "2D", "Adventure"],
    os: ["windows", "mac", "linux"],
    releaseDate: "May 16, 2011",
    rating: "Overwhelmingly Positive",
    reviewCount: "960,200 User Reviews"
  },
  {
    id: "grim-dawn",
    title: "Grim Dawn",
    price: 24.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/219990/header.jpg",
    tags: ["Action RPG", "Hack and Slash", "Dark Fantasy", "RPG"],
    os: ["windows"],
    releaseDate: "Feb 25, 2016",
    rating: "Very Positive",
    reviewCount: "72,000 User Reviews"
  },
  {
    id: "dmc",
    title: "DmC: Devil May Cry",
    price: 29.99,
    discount: 75,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/220440/header.jpg",
    tags: ["Action", "Hack and Slash", "Great Soundtrack", "Gore"],
    os: ["windows"],
    releaseDate: "Jan 24, 2013",
    rating: "Very Positive",
    reviewCount: "16,000 User Reviews"
  },
  {
    id: "elden-ring-wish",
    title: "Elden Ring",
    price: 34.99,
    discount: 34,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    tags: ["Souls-like", "RPG", "Dark Fantasy", "Open-world"],
    os: ["windows", "mac"],
    releaseDate: "25 Feb 2022",
    rating: "Very Positive",
    reviewCount: "534,170 User Reviews"
  }
];

export const BROWSE_GAMES: GameData[] = [
  {
    id: "genshin-impact",
    title: "Genshin Impact",
    price: 0,
    discount: 0,
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=400",
    tags: ["Anime", "RPG", "Open-world", "Exploration", "Action", "Free-to-Play"],
    os: ["windows"],
    releaseDate: "Sep 28, 2020",
    rating: "Very Positive",
    reviewCount: "12,000 User Reviews"
  },
  {
    id: "honkai-star-rail",
    title: "Honkai: Star Rail",
    price: 0,
    discount: 0,
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=400",
    tags: ["Anime", "RPG", "Turn-Based", "Free-to-Play", "Single-Player"],
    os: ["windows"],
    releaseDate: "Apr 26, 2023",
    rating: "Very Positive",
    reviewCount: "8,500 User Reviews"
  },
  {
    id: "persona-5-royal",
    title: "Persona 5 Royal",
    price: 59.99,
    discount: 50,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1687950/header.jpg",
    tags: ["Anime", "RPG", "Turn-Based", "Story Rich", "Single-Player"],
    os: ["windows"],
    releaseDate: "Oct 21, 2022",
    rating: "Overwhelmingly Positive",
    reviewCount: "43,000 User Reviews"
  },
  {
    id: "nier-automata",
    title: "NieR:Automata™",
    price: 39.99,
    discount: 50,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/524220/header.jpg",
    tags: ["Anime", "Action", "RPG", "Sci-fi", "Great Soundtrack"],
    os: ["windows"],
    releaseDate: "Mar 17, 2017",
    rating: "Very Positive",
    reviewCount: "92,000 User Reviews"
  },
  {
    id: "guilty-gear-strive",
    title: "GUILTY GEAR -STRIVE-",
    price: 39.99,
    discount: 50,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1384160/header.jpg",
    tags: ["Anime", "Fighting", "2D Fighter", "Action", "Multiplayer"],
    os: ["windows"],
    releaseDate: "Jun 11, 2021",
    rating: "Very Positive",
    reviewCount: "32,000 User Reviews"
  },
  {
    id: "naruto-storm-4",
    title: "NARUTO SHIPPUDEN: Ultimate Ninja STORM 4",
    price: 19.99,
    discount: 80,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/349040/header.jpg",
    tags: ["Anime", "Action", "Fighting", "Multiplayer", "Ninja"],
    os: ["windows"],
    releaseDate: "Feb 4, 2016",
    rating: "Very Positive",
    reviewCount: "74,000 User Reviews"
  },
  {
    id: "dragon-ball-fighterz",
    title: "DRAGON BALL FighterZ",
    price: 59.99,
    discount: 85,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/678950/header.jpg",
    tags: ["Anime", "Fighting", "Action", "Multiplayer", "2D Fighter"],
    os: ["windows"],
    releaseDate: "Jan 26, 2018",
    rating: "Very Positive",
    reviewCount: "48,000 User Reviews"
  },
  {
    id: "fallout-4",
    title: "Fallout 4",
    price: 19.99,
    discount: 75,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/377160/header.jpg",
    tags: ["Open-World", "Post-Apocalyptic", "Single-Player", "Exploration", "RPG"],
    os: ["windows"],
    releaseDate: "Nov 10, 2015",
    rating: "Very Positive",
    reviewCount: "207,000 User Reviews"
  },
  {
    id: "division-2",
    title: "Tom Clancy's The Division® 2",
    price: 29.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2221490/header.jpg",
    tags: ["Multiplayer", "Action", "Third-Person Shooter", "Looter Shooter"],
    os: ["windows"],
    releaseDate: "Jan 12, 2023",
    rating: "Mixed",
    reviewCount: "9,500 User Reviews"
  },
  {
    id: "remnant-2",
    title: "Remnant II",
    price: 49.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1282100/header.jpg",
    tags: ["Souls-like", "RPG", "Action", "Adventure"],
    os: ["windows"],
    releaseDate: "Jul 25, 2023",
    rating: "Very Positive",
    reviewCount: "23,000 User Reviews"
  },
  {
    id: "fallout-vr",
    title: "Fallout VR",
    price: 59.99,
    discount: 75,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/611660/header.jpg",
    tags: ["VR", "Open-World", "Post-Apocalyptic", "RPG"],
    os: ["windows"],
    releaseDate: "Dec 12, 2017",
    rating: "Mixed",
    reviewCount: "4,600 User Reviews"
  },
  {
    id: "skibidi-hero",
    title: "Skibidi Toilet Hero",
    price: 0,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2420110/header.jpg", // placeholder
    tags: ["Action", "Indie", "Casual FPS", "Fast-Paced"],
    os: ["windows"],
    releaseDate: "Q4 2023",
    rating: "No Reviews Yet",
    reviewCount: "Coming Soon"
  },
  {
    id: "borderlands-2",
    title: "Borderlands 2",
    price: 19.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/49520/header.jpg",
    tags: ["Loot", "Shooter", "Action", "Co-op"],
    os: ["windows", "mac", "linux"],
    releaseDate: "Sep 18, 2012",
    rating: "Overwhelmingly Positive",
    reviewCount: "187,000 User Reviews"
  },
  {
    id: "outer-worlds",
    title: "The Outer Worlds",
    price: 29.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/578650/header.jpg",
    tags: ["Action", "RPG", "Exploration", "Open-world"],
    os: ["windows"],
    releaseDate: "Oct 23, 2020",
    rating: "Very Positive",
    reviewCount: "20,000 User Reviews"
  },
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    price: 59.99,
    discount: 50,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
    tags: ["Action", "RPG", "Open-World", "Cyberpunk", "Futuristic"],
    os: ["windows"],
    releaseDate: "Dec 10, 2020",
    rating: "Very Positive",
    reviewCount: "642,000 User Reviews"
  },
  {
    id: "hades-2",
    title: "Hades II",
    price: 29.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
    tags: ["Rogue-like", "Action", "RPG", "Indie"],
    os: ["windows", "mac"],
    releaseDate: "May 6, 2024",
    rating: "Overwhelmingly Positive",
    reviewCount: "35,200 User Reviews"
  },
  {
    id: "hollow-knight",
    title: "Hollow Knight",
    price: 14.99,
    discount: 50,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg",
    tags: ["Metroidvania", "Platformer", "Action", "Indie", "Souls-like"],
    os: ["windows", "mac", "linux"],
    releaseDate: "Feb 24, 2017",
    rating: "Overwhelmingly Positive",
    reviewCount: "285,000 User Reviews"
  },
  {
    id: "terraria",
    title: "Terraria",
    price: 9.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg",
    tags: ["Sandbox", "Survival", "Adventure", "Co-op", "Crafting"],
    os: ["windows", "mac", "linux"],
    releaseDate: "May 16, 2011",
    rating: "Overwhelmingly Positive",
    reviewCount: "1,100,000 User Reviews"
  },
  {
    id: "stardew-valley",
    title: "Stardew Valley",
    price: 14.99,
    discount: 20,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg",
    tags: ["Farming Sim", "Casual", "RPG", "Simulation", "Relaxing"],
    os: ["windows", "mac", "linux"],
    releaseDate: "Feb 26, 2016",
    rating: "Overwhelmingly Positive",
    reviewCount: "542,000 User Reviews"
  },
  {
    id: "cs2",
    title: "Counter-Strike 2",
    price: 0.01,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/730/header.jpg",
    tags: ["FPS", "Shooter", "Action", "Multiplayer", "Competitive", "Free-to-Play"],
    os: ["windows", "linux"],
    releaseDate: "Sep 27, 2023",
    rating: "Very Positive",
    reviewCount: "7,800,000 User Reviews"
  },
  {
    id: "dota-2",
    title: "Dota 2",
    price: 0.01,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/570/header.jpg",
    tags: ["MOBA", "Strategy", "Multiplayer", "Co-op", "PvP", "Free-to-Play"],
    os: ["windows", "mac", "linux"],
    releaseDate: "Jul 9, 2013",
    rating: "Very Positive",
    reviewCount: "2,200,000 User Reviews"
  },
  {
    id: "apex-legends",
    title: "Apex Legends",
    price: 0.01,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1172470/header.jpg",
    tags: ["Battle Royale", "FPS", "Shooter", "Action", "Multiplayer", "Free-to-Play"],
    os: ["windows"],
    releaseDate: "Nov 5, 2020",
    rating: "Very Positive",
    reviewCount: "780,000 User Reviews"
  },
  {
    id: "gta-v",
    title: "Grand Theft Auto V",
    price: 29.99,
    discount: 60,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
    tags: ["Action", "Open-World", "Multiplayer", "Crime"],
    os: ["windows"],
    releaseDate: "Apr 14, 2015",
    rating: "Very Positive",
    reviewCount: "1,550,000 User Reviews"
  },
  {
    id: "rdr-2",
    title: "Red Dead Redemption 2",
    price: 59.99,
    discount: 67,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",
    tags: ["Open-World", "Story Rich", "Western", "Action", "RPG"],
    os: ["windows"],
    releaseDate: "Dec 5, 2019",
    rating: "Overwhelmingly Positive",
    reviewCount: "480,000 User Reviews"
  },
  {
    id: "forza-5",
    title: "Forza Horizon 5",
    price: 59.99,
    discount: 50,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg",
    tags: ["Racing", "Open-World", "Driving", "Sports"],
    os: ["windows"],
    releaseDate: "Nov 9, 2021",
    rating: "Very Positive",
    reviewCount: "155,000 User Reviews"
  },
  {
    id: "fc-24",
    title: "EA SPORTS FC™ 24",
    price: 69.99,
    discount: 80,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2195250/header.jpg",
    tags: ["Sports", "Soccer", "Multiplayer", "Controller"],
    os: ["windows"],
    releaseDate: "Sep 28, 2023",
    rating: "Mixed",
    reviewCount: "68,000 User Reviews"
  },
  {
    id: "grim-dawn-browse",
    title: "Grim Dawn",
    price: 24.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/219990/header.jpg",
    tags: ["RPG", "Action RPG", "Hack and Slash", "Dark Fantasy", "Adventure"],
    os: ["windows"],
    releaseDate: "Feb 25, 2016",
    rating: "Very Positive",
    reviewCount: "72,000 User Reviews"
  },
  {
    id: "dmc-browse",
    title: "DmC: Devil May Cry",
    price: 29.99,
    discount: 75,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/220440/header.jpg",
    tags: ["Action", "Hack and Slash", "Great Soundtrack", "Gore", "Adventure"],
    os: ["windows"],
    releaseDate: "Jan 24, 2013",
    rating: "Very Positive",
    reviewCount: "16,000 User Reviews"
  },
  {
    id: "lies-of-p-browse",
    title: "Lies of P",
    price: 59.99,
    discount: 30,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1627720/header.jpg",
    tags: ["Souls-like", "RPG", "Dark Fantasy", "Action", "Single-Player"],
    os: ["windows", "mac"],
    releaseDate: "Sep 18, 2023",
    rating: "Very Positive",
    reviewCount: "25,000 User Reviews"
  },
  {
    id: "witcher-3",
    title: "The Witcher 3: Wild Hunt",
    price: 39.99,
    discount: 75,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg",
    tags: ["RPG", "Open World", "Story Rich", "Atmospheric", "Adventure"],
    os: ["windows"],
    releaseDate: "May 18, 2015",
    rating: "Overwhelmingly Positive",
    reviewCount: "700,000 User Reviews"
  },
  {
    id: "monster-hunter-world",
    title: "Monster Hunter: World",
    price: 29.99,
    discount: 50,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/582010/header.jpg",
    tags: ["Action", "Co-op", "RPG", "Multiplayer", "Adventure"],
    os: ["windows"],
    releaseDate: "Aug 9, 2018",
    rating: "Very Positive",
    reviewCount: "250,000 User Reviews"
  },
  {
    id: "portal-2",
    title: "Portal 2",
    price: 9.99,
    discount: 90,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/620/header.jpg",
    tags: ["Puzzle", "Co-op", "First-Person", "Sci-fi", "Casual"],
    os: ["windows", "mac", "linux"],
    releaseDate: "Apr 18, 2011",
    rating: "Overwhelmingly Positive",
    reviewCount: "350,000 User Reviews"
  },
  {
    id: "civ-6",
    title: "Sid Meier’s Civilization VI",
    price: 59.99,
    discount: 90,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/289070/header.jpg",
    tags: ["Strategy", "Turn-Based Strategy", "Historical", "Multiplayer"],
    os: ["windows", "mac", "linux"],
    releaseDate: "Oct 20, 2016",
    rating: "Very Positive",
    reviewCount: "210,000 User Reviews"
  },
  {
    id: "cities-skylines",
    title: "Cities: Skylines",
    price: 29.99,
    discount: 70,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/255710/header.jpg",
    tags: ["Simulation", "City Builder", "Management", "Casual", "Strategy"],
    os: ["windows", "mac", "linux"],
    releaseDate: "Mar 10, 2015",
    rating: "Very Positive",
    reviewCount: "185,000 User Reviews"
  },
  {
    id: "rust",
    title: "Rust",
    price: 39.99,
    discount: 33,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/252490/header.jpg",
    tags: ["Survival", "Crafting", "Multiplayer", "Open World", "Action"],
    os: ["windows", "mac"],
    releaseDate: "Feb 8, 2018",
    rating: "Very Positive",
    reviewCount: "820,000 User Reviews"
  },
  {
    id: "ark-survival",
    title: "ARK: Survival Evolved",
    price: 19.99,
    discount: 75,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/346110/header.jpg",
    tags: ["Survival", "Dinosaurs", "Multiplayer", "Crafting", "Adventure"],
    os: ["windows", "mac", "linux"],
    releaseDate: "Aug 27, 2017",
    rating: "Very Positive",
    reviewCount: "510,000 User Reviews"
  },
  {
    id: "pubg",
    title: "PUBG: BATTLEGROUNDS",
    price: 0,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/578080/header.jpg",
    tags: ["Survival", "Shooter", "Multiplayer", "Battle Royale", "Action", "Free-to-Play"],
    os: ["windows"],
    releaseDate: "Dec 21, 2017",
    rating: "Mixed",
    reviewCount: "2,400,000 User Reviews"
  },
  {
    id: "left-4-dead-2",
    title: "Left 4 Dead 2",
    price: 9.99,
    discount: 90,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/550/header.jpg",
    tags: ["Zombies", "Co-op", "FPS", "Multiplayer", "Action"],
    os: ["windows", "mac", "linux"],
    releaseDate: "Nov 17, 2009",
    rating: "Overwhelmingly Positive",
    reviewCount: "650,000 User Reviews"
  },
  {
    id: "forza-4",
    title: "Forza Horizon 4",
    price: 59.99,
    discount: 80,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1293830/header.jpg",
    tags: ["Racing", "Open World", "Driving", "Sports", "Multiplayer"],
    os: ["windows"],
    releaseDate: "Mar 9, 2021",
    rating: "Very Positive",
    reviewCount: "210,000 User Reviews"
  },
  {
    id: "elden-ring-browse",
    title: "Elden Ring",
    price: 59.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    tags: ["Souls-like", "RPG", "Dark Fantasy", "Open-world", "Adventure"],
    os: ["windows", "mac"],
    releaseDate: "Feb 25, 2022",
    rating: "Very Positive",
    reviewCount: "534,000 User Reviews"
  },
  {
    id: "f1-23",
    title: "F1® 23",
    price: 69.99,
    discount: 75,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2108330/header.jpg",
    tags: ["Racing", "Sports", "Simulation", "Driving", "Multiplayer"],
    os: ["windows"],
    releaseDate: "Jun 16, 2023",
    rating: "Very Positive",
    reviewCount: "18,000 User Reviews"
  },
  {
    id: "sims-4",
    title: "The Sims™ 4",
    price: 0,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1222670/header.jpg",
    tags: ["Simulation", "Casual", "Life Sim", "Single-Player", "Free-to-Play"],
    os: ["windows", "mac"],
    releaseDate: "Sep 2, 2014",
    rating: "Very Positive",
    reviewCount: "130,000 User Reviews"
  }
];

export const FREE_TO_PLAY_GAMES: GameData[] = [
  {
    id: "destiny-2",
    title: "Destiny 2",
    price: 0,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1085660/header.jpg",
    tags: ["Free to Play", "Open World", "FPS", "Looter Shooter"],
    os: ["windows"]
  },
  {
    id: "halo-infinite",
    title: "Halo Infinite",
    price: 0,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1240440/header.jpg",
    tags: ["Free to Play", "FPS", "Arena Shooter", "Multiplayer"],
    os: ["windows"]
  },
  {
    id: "tf2",
    title: "Team Fortress 2",
    price: 0,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/440/header.jpg",
    tags: ["Free to Play", "Hero Shooter", "Multiplayer", "FPS"],
    os: ["windows", "mac", "linux"]
  }
];

export const UNDER_10_GAMES: GameData[] = [
  {
    id: "ats",
    title: "American Truck Simulator",
    price: 19.99,
    discount: 75,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/270880/header.jpg",
    tags: ["Simulation", "Driving", "Relaxing", "Open World"],
    os: ["windows", "mac", "linux"]
  },
  {
    id: "batman-knight",
    title: "Batman™: Arkham Knight",
    price: 19.99,
    discount: 80,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/208650/header.jpg",
    tags: ["Action", "Open World", "Batman", "Stealth"],
    os: ["windows"]
  },
  {
    id: "mk11",
    title: "Mortal Kombat 11",
    price: 49.99,
    discount: 80,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/976310/header.jpg",
    tags: ["Fighting", "Gore", "Action", "Multiplayer"],
    os: ["windows"]
  }
];

export const DOWNLOAD_GAMES = [
  {
    id: "me2",
    title: "Mass Effect 2",
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/24980/header.jpg",
    status: "downloading",
    currentSpeed: "12 MBps",
    peakSpeed: "48 MBps",
    diskSpeed: "64 MBps",
    progress: 25,
    downloadedSize: "1.5 GB",
    totalSize: "6 GB",
    totalSizeArchive: "12 GB",
    eta: "00:12 Remaining"
  },
  {
    id: "batman-knight-dl",
    title: "Batman: Arkham Knight",
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/208650/header.jpg",
    status: "paused",
    currentSpeed: "0 MBps",
    peakSpeed: "48 MBps",
    diskSpeed: "64 MBps",
    progress: 33,
    downloadedSize: "2 GB",
    totalSize: "6 GB",
    totalSizeArchive: "12 GB"
  },
  {
    id: "batman-origins-dl",
    title: "Batman: Arkham Origins",
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/209000/header.jpg",
    status: "awaiting",
    currentSpeed: "0 MBps",
    peakSpeed: "0 MBps",
    diskSpeed: "0 MBps",
    progress: 0,
    downloadedSize: "0 GB",
    totalSize: "6 GB",
    totalSizeArchive: "12 GB"
  },
  {
    id: "bioshock-dl",
    title: "Bioshock",
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/7670/header.jpg",
    status: "completed",
    currentSpeed: "0 MBps",
    peakSpeed: "48 MBps",
    diskSpeed: "64 MBps",
    progress: 100,
    downloadedSize: "6 GB",
    totalSize: "6 GB",
    totalSizeArchive: "12 GB"
  },
  {
    id: "halo-dl",
    title: "Halo: The Master Chief Collection",
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/976730/header.jpg",
    status: "completed",
    currentSpeed: "0 MBps",
    peakSpeed: "48 MBps",
    diskSpeed: "64 MBps",
    progress: 100,
    downloadedSize: "6 GB",
    totalSize: "6 GB",
    totalSizeArchive: "12 GB"
  },
  {
    id: "bioshock-infinite-dl",
    title: "Bioshock Infinite",
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/8870/header.jpg",
    status: "completed",
    currentSpeed: "0 MBps",
    peakSpeed: "48 MBps",
    diskSpeed: "64 MBps",
    progress: 100,
    downloadedSize: "6 GB",
    totalSize: "6 GB",
    totalSizeArchive: "12 GB"
  }
];

export const STREAM_GAMES = [
  {
    id: "cities2",
    title: "Cities Skylines II",
    viewers: "22K",
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/949230/header.jpg"
  },
  {
    id: "vermintide2",
    title: "Warhammer Vermintide II",
    viewers: "30K",
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/552500/header.jpg"
  },
  {
    id: "ets2",
    title: "Euro Truck Simulator 2",
    viewers: "10K",
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg"
  }
];
