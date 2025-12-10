import type { AuctionFullInfo } from "../../../types/auctions/auction.type";
import { Countdown } from "../../molecules/auction/Countdown";
import { CreateBidModal } from "./bid/CreateBidModal";

interface AuctionInfoProps {
  auction: AuctionFullInfo;
}

export const AuctionBidPanel = ({ auction }: AuctionInfoProps) => {
  return (
    <div className="flex flex-col gap-6">
      <Countdown endTime={auction.end_time} className="text-8xl" />
      <div className="flex items-center">
        <CreateBidModal auction={auction} />
      </div>
    </div>
  );
};
