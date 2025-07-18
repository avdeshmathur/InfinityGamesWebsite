export interface Game {
  id: string;
  title: string;
  description: string;
  genre: string;
  platform: string[];
  status: "released" | "development" | "coming-soon";
  image: string;
  releaseDate: string;
  features: string[];
}

export const featuredGames: Game[] = [
  {
    id: "1",
    title: "Smash N Collect",
    description:
      "An addictive arcade-style game where players smash objects and collect rewards in a fast-paced, satisfying gameplay experience.",
    genre: "Arcade",
    platform: ["Mobile", "Android", "iOS"],
    status: "released",
    image:
      "/SmashNCollectGif.gif",
    releaseDate: "2024",
    features: ["Addictive Gameplay", "Power-ups", "Daily Rewards", "Leaderboards"],
  },
  {
    id: "2",
    title: "Gacha Heroes",
    description:
      "Collect, upgrade, and battle with unique heroes in this vibrant gacha RPG adventure. Summon rare characters, build your dream team, and conquer challenging quests!",
    genre: "Gacha RPG",
    platform: ["Mobile", "Android", "iOS"],
    status: "released",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=600&fit=crop",
    releaseDate: "2024",
    features: [
      "Hero Collection",
      "Strategic Battles",
      "Daily Summons",
      "Guild System",
    ],
  },
  {
    id: "3",
    title: "Neon City Racers",
    description:
      "High-speed racing through cyberpunk cityscapes with customizable vehicles, dynamic weather, and an immersive futuristic world.",
    genre: "Racing",
    platform: ["PC", "PlayStation 5", "Xbox Series X"],
    status: "coming-soon",
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&h=600&fit=crop",
    releaseDate: "2025",
    features: [
      "60+ Vehicles",
      "Dynamic Weather",
      "Online Multiplayer",
      "Track Editor",
    ],
  },
  {
    id: "4",
    title: "Mystic Legends",
    description:
      "A turn-based strategy game with deep lore, tactical combat, and magical creatures in a beautifully crafted fantasy universe.",
    genre: "Strategy RPG",
    platform: ["PC", "Mobile", "Nintendo Switch"],
    status: "released",
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
    releaseDate: "2023",
    features: [
      "Turn-based Combat",
      "Creature Collection",
      "Story Campaign",
      "PvP Arena",
    ],
  },
];

export const getGamesByStatus = (status: Game["status"]) => {
  return featuredGames.filter((game) => game.status === status);
};

export const getGameById = (id: string) => {
  return featuredGames.find((game) => game.id === id);
};
