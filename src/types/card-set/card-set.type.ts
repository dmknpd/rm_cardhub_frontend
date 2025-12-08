import type { Card } from "../card/card.type";

export interface CardSet {
  id: number;
  name: string;
  image: string | null;
  bonus_rating: number;
  created_at: Date;
  cards?: Card[];
}
