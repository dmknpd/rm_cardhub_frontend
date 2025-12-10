import { ActionModal } from "../../ActionModal";
import { CreateBidForm } from "../../../molecules/auction/bid/CreateBidForm";
import type { AuctionFullInfo } from "../../../../types/auctions/auction.type";

interface CreateBidModal {
  auction: AuctionFullInfo;
}

export const CreateBidModal = ({ auction }: CreateBidModal) => {
  return (
    <ActionModal
      title="Make Bid"
      variant="accent"
      ActionComponent={CreateBidForm}
      actionProps={{ auction }}
    />
  );
};
