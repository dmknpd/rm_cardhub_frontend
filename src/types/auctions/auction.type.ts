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
  canceled: boolean;
  userCard: UserCard;
  createdBy: User;
  created_at: Date;
  updated_at: Date;
}

export interface AuctionFullInfo extends Auction {
  bids: Bid[];
}

export interface Bid {
  id: number;
  amount: number;
  user: User;
  created_at: Date;
}

export interface PriceHistory {
  date: Date;
  price: number;
}
