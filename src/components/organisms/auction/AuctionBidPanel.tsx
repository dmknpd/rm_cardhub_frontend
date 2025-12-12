import type {
  AuctionFullInfo,
  Bid,
} from "../../../types/auctions/auction.type";
import { Countdown } from "../../molecules/auction/Countdown";
import { CreateBidModal } from "./bid/CreateBidModal";

interface AuctionInfoProps {
  auction: AuctionFullInfo;
  maxBid: Bid | null;
}

export const AuctionBidPanel = ({ auction, maxBid }: AuctionInfoProps) => {
  return (
    <div className="flex flex-col gap-6">
      <Countdown endTime={auction.end_time} className="text-8xl" />
      <div className="flex items-center">
        <CreateBidModal auction={auction} maxBid={maxBid} />
      </div>
    </div>
  );
};
