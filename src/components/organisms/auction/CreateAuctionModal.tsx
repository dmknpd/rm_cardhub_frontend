import { ActionModal } from "../ActionModal";
import { CreateAuctionForm } from "../../molecules/auction/CreateAuctionForm";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const CreateAuctionModal = () => {
  const { t } = useI18n();

  return (
    <div>
      <ActionModal
        title={t("auctions.createAuction")}
        variant="accent"
        ActionComponent={CreateAuctionForm}
      />
    </div>
  );
};
