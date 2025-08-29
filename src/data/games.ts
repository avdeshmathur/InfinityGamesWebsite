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
      "/SmashNCollectGIF.gif",
    releaseDate: "2024",
    features: ["Addictive Gameplay", "Power-ups", "Daily Rewards", "Leaderboards"],
  },
  {
    id: "2",
    title: "Gaucha Heroes",
    description:
      "Collect, upgrade, and battle with unique heroes in this vibrant gacha RPG adventure. Summon rare characters, build your dream team, and conquer challenging quests!",
    genre: "Gacha RPG",
    platform: ["Mobile", "Android", "iOS"],
    status: "released",
    image:
      "/GauchaHeroesGIF.gif",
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
    title: "Chaos in Clouds",
    description:
      "Dodge obstacles and master the skies in a fast-paced arcade adventure above the clouds.",
    genre: "Arcade",
    platform: ["Mobile", "Android", "iOS"],
    status: "released",
    image:
      "/ChaosInCloudsGIF.gif",
    releaseDate: "2024",
    features: [
      "Endless Runner",
      "Power-ups",
      "Leaderboards",
      "Daily Challenges",
    ],
  },
  {
    id: "4",
    title: "Battle Mania",
    description:
      "Fast, over-the-top action where every second counts. Smash through waves and chase high scores!",
    genre: "Action",
    platform: ["Mobile", "Android", "iOS"],
    status: "released",
    image:
      "/BattleManiaGIF.gif",
    releaseDate: "2024",
    features: [
      "Combo System",
      "Power-ups",
      "Boss Fights",
      "Arcade Leaderboards",
    ],
  },
];

export const getGamesByStatus = (status: Game["status"]) => {
  return featuredGames.filter((game) => game.status === status);
};

export const getGameById = (id: string) => {
  return featuredGames.find((game) => game.id === id);
};
