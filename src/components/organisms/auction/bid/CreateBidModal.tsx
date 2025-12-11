import { ActionModal } from "../../ActionModal";
import { CreateBidForm } from "../../../molecules/auction/bid/CreateBidForm";
import type {
  AuctionFullInfo,
  Bid,
} from "../../../../types/auctions/auction.type";

interface CreateBidModal {
  auction: AuctionFullInfo;
  maxBid: Bid | null;
}

export const CreateBidModal = ({ auction, maxBid }: CreateBidModal) => {
  return (
    <ActionModal
      title="Make Bid"
      variant="accent"
      ActionComponent={CreateBidForm}
      actionProps={{ auction, maxBid }}
    />
  );
};
