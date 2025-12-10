import type { AuctionFullInfo } from "../../../types/auctions/auction.type";
import { Countdown } from "../../molecules/auction/Countdown";

interface AuctionInfoProps {
  auction: AuctionFullInfo;
}

export const AuctionBidPanel = ({ auction }: AuctionInfoProps) => {
  return (
    <div className="">
      <Countdown endTime={auction.end_time} className="text-8xl" />
    </div>
  );
};
