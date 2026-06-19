export type GameData = {
  id: string;
  title: string;
  price: number;
  discount: number;
  image: string;
  tags: string[];
  os: string[];
};

export const FEATURED_GAMES: GameData[] = [
  {
    id: "1",
    title: "Elden Ring",
    price: 34.99,
    discount: 0,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    tags: ["Souls-like", "Dark Fantasy", "RPG"],
    os: ["windows"]
  },
  {
    id: "2",
    title: "Cyberpunk 2077",
    price: 59.99,
    discount: 50,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
    tags: ["Cyberpunk", "Open World", "RPG"],
    os: ["windows"]
  },
  {
    id: "3",
    title: "Baldur's Gate 3",
    price: 59.99,
    discount: 10,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg",
    tags: ["RPG", "Choices Matter", "Story Rich"],
    os: ["windows", "mac"]
  }
];

export const SPECIAL_OFFERS: GameData[] = [
  {
    id: "4",
    title: "Red Dead Redemption 2",
    price: 59.99,
    discount: 67,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",
    tags: ["Action", "Adventure", "Open World"],
    os: ["windows"]
  },
  {
    id: "5",
    title: "Grand Theft Auto V",
    price: 39.99,
    discount: 63,
    image: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
    tags: ["Action", "Open World", "Multiplayer"],
    os: ["windows"]
  }
];
