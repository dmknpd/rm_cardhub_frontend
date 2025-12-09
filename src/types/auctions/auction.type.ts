import type { UserCard } from "../user/user-card/user-card.type";
import type { User } from "../user/user.type";

export interface Auction {
  id: number;
  start_price: number;
  min_bid_step: number;
  max_bid: number;
  min_duration_seconds: number;
  extension_seconds: number;
  end_time: Date;
  active: boolean;
  created_at: Date;
  updated_at: Date;
  createdBy?: User;
  userCard: UserCard;
  bids: Bid[];
}

export interface Bid {
  id: number;
  amount: number;
  user: User;
  created_at: Date;
}
