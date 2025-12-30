import { useAuth } from "../../../hooks/auth/useAuth";
import type {
  AuctionFullInfo,
  Bid,
} from "../../../types/auctions/auction.type";
import { Countdown } from "../../molecules/auction/Countdown";
import { CreateBidModal } from "./bid/CreateBidModal";
import { CancelAuctionModal } from "./CancelAuctionModal";

interface AuctionInfoProps {
  auction: AuctionFullInfo;
  maxBid: Bid | null;
}

export const AuctionBidPanel = ({ auction, maxBid }: AuctionInfoProps) => {
  const { userId, isAdmin } = useAuth();

  const canCancel = isAdmin || userId === auction.createdBy.id;
  const isActive = auction.active;

  return (
    <div className="flex flex-col gap-6">
      <Countdown endTime={auction.end_time} className="text-8xl" />
      <div className="flex flex-col gap-3 items-center">
        {isActive && <CreateBidModal auction={auction} maxBid={maxBid} />}

        {canCancel && isActive && <CancelAuctionModal auction={auction} />}
      </div>
    </div>
  );
};
