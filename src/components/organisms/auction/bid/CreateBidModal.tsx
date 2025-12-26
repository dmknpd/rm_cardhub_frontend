import { ActionModal } from "../../ActionModal";
import { CreateBidForm } from "../../../molecules/auction/bid/CreateBidForm";
import type {
  AuctionFullInfo,
  Bid,
} from "../../../../types/auctions/auction.type";
import { useAuth } from "../../../../hooks/auth/useAuth";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface CreateBidModal {
  auction: AuctionFullInfo;
  maxBid: Bid | null;
}

export const CreateBidModal = ({ auction, maxBid }: CreateBidModal) => {
  const { t } = useI18n();

  const { userId } = useAuth();

  const isOwner = auction.createdBy.id === userId;
  const isMaxBidOwner = maxBid?.user.id === userId;

  return (
    <ActionModal
      title={
        isMaxBidOwner ? t("auctions.yourBidHighest") : t("auctions.makeBid")
      }
      variant="accent"
      ActionComponent={CreateBidForm}
      actionProps={{ auction, maxBid }}
      disabled={!auction.active || isMaxBidOwner || isOwner}
    />
  );
};
