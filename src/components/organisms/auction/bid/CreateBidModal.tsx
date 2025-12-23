import { ActionModal } from "../../ActionModal";
import { CreateBidForm } from "../../../molecules/auction/bid/CreateBidForm";
import type {
  AuctionFullInfo,
  Bid,
} from "../../../../types/auctions/auction.type";
import { useAuth } from "../../../../hooks/auth/useAuth";

interface CreateBidModal {
  auction: AuctionFullInfo;
  maxBid: Bid | null;
}

export const CreateBidModal = ({ auction, maxBid }: CreateBidModal) => {
  const { userId } = useAuth();

  const isOwner = auction.createdBy.id === userId;
  const isMaxBidOwner = maxBid?.user.id === userId;

  return (
    <ActionModal
      title={isMaxBidOwner ? "Your Bid Is The Highest" : "Make Bid"}
      variant="accent"
      ActionComponent={CreateBidForm}
      actionProps={{ auction, maxBid }}
      disabled={!auction.active || isMaxBidOwner || isOwner}
    />
  );
};
