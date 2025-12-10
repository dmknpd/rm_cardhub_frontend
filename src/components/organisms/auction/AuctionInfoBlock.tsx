import type { AuctionFullInfo } from "../../../types/auctions/auction.type";
import { CardInfo } from "../card/CardInfo";
import { AuctionBidPanel } from "./AuctionBidPanel";
import { AuctionInfo } from "./AuctionInfo";

interface AuctionInfoBlockProps {
  auction: AuctionFullInfo;
}

export const AuctionInfoBlock = ({ auction }: AuctionInfoBlockProps) => {
  const card = auction.userCard.card;

  return (
    <div className="flex flex-col gap-6 items-center">
      <AuctionBidPanel auction={auction} />
      <AuctionInfo auction={auction} />
      <CardInfo card={card} />
    </div>
  );
};
