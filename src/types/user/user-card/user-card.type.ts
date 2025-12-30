import type { Card } from "../../card/card.type";
import type { User } from "../user.type";

export interface UserCard {
  id: number;
  card: Card;
  user?: User;
  obtained_at: Date;
}

export interface UserCardsStats {
  total: number;
  byRarity: {
    common: number;
    rare: number;
    epic: number;
    legendary: number;
  };
}
