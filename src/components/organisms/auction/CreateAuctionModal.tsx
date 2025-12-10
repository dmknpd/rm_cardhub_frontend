import { ActionModal } from "../ActionModal";
import { CreateAuctionForm } from "../../molecules/auction/CreateAuctionForm";

export const CreateAuctionModal = () => {
  return (
    <ActionModal
      title="Create Auction"
      variant="accent"
      ActionComponent={CreateAuctionForm}
    />
  );
};
