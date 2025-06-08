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
    title: "Cosmic Odyssey",
    description:
      "An epic space exploration RPG where players traverse the galaxy, build alliances, and uncover ancient mysteries.",
    genre: "Action RPG",
    platform: ["PC", "PlayStation 5", "Xbox Series X"],
    status: "released",
    image:
      "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&h=600&fit=crop",
    releaseDate: "2024",
    features: ["Open World", "Multiplayer Co-op", "4K Graphics", "Ray Tracing"],
  },
  {
    id: "2",
    title: "Shadow Realm",
    description:
      "A dark fantasy action game featuring intense combat, mystical powers, and a gripping storyline.",
    genre: "Dark Fantasy",
    platform: ["PC", "PlayStation 5", "Xbox Series X", "Nintendo Switch"],
    status: "development",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop",
    releaseDate: "2024",
    features: [
      "Souls-like Combat",
      "Magic System",
      "Boss Battles",
      "Character Customization",
    ],
  },
  {
    id: "3",
    title: "Neon City Racers",
    description:
      "High-speed racing through cyberpunk cityscapes with customizable vehicles and dynamic weather.",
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
      "A turn-based strategy game with deep lore, tactical combat, and magical creatures.",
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
  {
    id: "5",
    title: "Quantum Builders",
    description:
      "A creative sandbox game where players manipulate quantum mechanics to build impossible structures.",
    genre: "Sandbox",
    platform: ["PC", "Mac"],
    status: "development",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop",
    releaseDate: "2025",
    features: [
      "Physics Simulation",
      "Creative Tools",
      "Community Sharing",
      "VR Support",
    ],
  },
  {
    id: "6",
    title: "Arctic Survival",
    description:
      "Survive in the harsh Arctic wilderness with realistic survival mechanics and stunning environments.",
    genre: "Survival",
    platform: ["PC", "PlayStation 5", "Xbox Series X"],
    status: "coming-soon",
    image:
      "https://images.unsplash.com/photo-1551582045-6ec9c11d8697?w=800&h=600&fit=crop",
    releaseDate: "2024",
    features: [
      "Realistic Weather",
      "Crafting System",
      "Wildlife AI",
      "Day/Night Cycle",
    ],
  },
];

export const getGamesByStatus = (status: Game["status"]) => {
  return featuredGames.filter((game) => game.status === status);
};

export const getGameById = (id: string) => {
  return featuredGames.find((game) => game.id === id);
};
