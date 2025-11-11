export interface Card {
  id: number;
  name: string;
  image: string;
  rarity: CardRarityType;
  character_type: CharacterType;
  active?: boolean;
  location?: Location;
  episodes?: Episode[];
  source?: CardSourceType;
  created_at: Date;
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
  created_at: Date;
}

export type CardRarityType = "common" | "rare" | "epic" | "legendary";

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

export type CardSourceType = "api" | "custom";
