import type { Auction } from "../auctions/auction.type";
import type { User } from "../user/user.type";

export interface Payment {
  id: number;
  method: PaymentMethodType;
  amount: number;
  reference?: string;
  status: PaymentStatusType;
  checkoutUrl: string;
  transaction?: Transaction;
  created_at: Date;
}

export type PaymentMethodType = "stripe" | "paypal";
export type PaymentStatusType = "pending" | "completed" | "failed";

export interface Transaction {
  id: number;
  cp: number;
  price?: number;
  type: TransactionType;
  created_at: Date;
  fromUser?: User;
  toUser?: User;
  auction?: Auction;
  payment?: Payment;
}

export type TransactionType =
  | "deposit"
  | "auction_bid"
  | "auction_refund"
  | "auction_payment";
