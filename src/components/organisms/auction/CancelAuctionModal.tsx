import { ActionModal } from "../ActionModal";
import type { Auction } from "../../../types/auctions/auction.type";
import { CancelAuctionAction } from "../../molecules/auction/CancelAuctionForm";

interface CancelAuctionModalProps {
  auction: Auction;
}

export const CancelAuctionModal = ({ auction }: CancelAuctionModalProps) => (
  <ActionModal
    title="Cancel Auction"
    variant="danger"
    ActionComponent={CancelAuctionAction}
    actionProps={{ auction }}
  />
);
