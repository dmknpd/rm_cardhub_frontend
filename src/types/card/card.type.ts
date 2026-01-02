export interface Card {
  id: number;
  name: string;
  image: string | null;
  rarity: CardRarityType;
  character_type: CharacterType;
  active?: boolean;
  source?: CardSourceType;
  isCollected?: boolean;
  created_at: Date;
}

export interface CardFullInfo extends Card {
  location: Location;
  episodes: Episode[];
  isTracked: boolean;
}

export interface Location {
  id: number;
  name: string;
  type: string;
  dimension: string;
  created_at: Date;
}

export interface Episode {
  id: number;
  name: string;
  episode: string;
  air_date: string;
  created_at: Date;
}

export type CardRarityType = "common" | "rare" | "epic" | "legendary";
export const CardRarityEnum: CardRarityType[] = [
  "common",
  "rare",
  "epic",
  "legendary",
];

export type CharacterType =
  | "Alien"
  | "Disease"
  | "Poopybutthole"
  | "Robot"
  | "Cronenberg"
  | "Humanoid"
  | "Human"
  | "Mythological Creature"
  | "unknown"
  | "Animal";

export const CharacterTypeEnum: CharacterType[] = [
  "Alien",
  "Disease",
  "Poopybutthole",
  "Robot",
  "Cronenberg",
  "Humanoid",
  "Human",
  "unknown",
  "Animal",
  "Mythological Creature",
];

export type CardSourceType = "api" | "custom";
