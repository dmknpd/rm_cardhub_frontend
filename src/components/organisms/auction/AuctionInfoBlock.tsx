import type { AuctionFullInfo } from "../../../types/auctions/auction.type";
import { CardInfo } from "../card/CardInfo";
import { AuctionBidPanel } from "./AuctionBidPanel";
import { AuctionInfo } from "./AuctionInfo";
import { BidsInfo } from "./BidsInfo";

interface AuctionInfoBlockProps {
  auction: AuctionFullInfo;
}

export const AuctionInfoBlock = ({ auction }: AuctionInfoBlockProps) => {
  const card = auction.userCard.card;
  const bids = auction.bids;

  return (
    <div className="space-y-6 flex flex-col items-center">
      <AuctionBidPanel auction={auction} />
      <AuctionInfo auction={auction} />
      <BidsInfo bids={bids} />
      <CardInfo card={card} />
    </div>
  );
};
