export interface Notification {
  id: number;
  payload: Record<string, string | number>;
  type: NotificationType;
  isRead: boolean;
  created_at: Date;
}

export type NotificationType =
  | "cardAcquired"
  | "cardRemoved"
  | "cardSetCompleted"
  | "cardSetBroken"
  | "auctionStarted"
  | "auctionEnded"
  | "auctionCanceled"
  | "bidOutbid"
  | "bidRefund";

export const NotificationTypeEnum: Record<string, NotificationType> = {
  CARD_ACQUIRED: "cardAcquired",
  CARD_REMOVED: "cardRemoved",
  CARD_SET_COMPLETED: "cardSetCompleted",
  CARD_SET_BROKEN: "cardSetBroken",
  AUCTION_STARTED: "auctionStarted",
  AUCTION_ENDED: "auctionEnded",
  AUCTION_CANCELED: "auctionCanceled",
  BID_OUTBID: "bidOutbid",
  BID_REFUND: "bidRefund",
};
