import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { useState } from "react";
import toast from "react-hot-toast";
import type { CloseModalProp } from "../Modal";
import { useI18n } from "../../../hooks/i18n/useI18n";
import type { Auction } from "../../../types/auctions/auction.type";
import { useCancelAuctionMutation } from "../../../services/api/auction/auction.api";

interface CancelAuctionActionProps extends CloseModalProp {
  auction: Auction;
}

export const CancelAuctionAction = ({
  auction,
  closeModal,
}: CancelAuctionActionProps) => {
  const [error, setError] = useState<string | null>(null);
  const [cancelAuction, { isLoading }] = useCancelAuctionMutation();

  const { t } = useI18n();

  const handleCancelAuction = async () => {
    try {
      await cancelAuction(auction.id).unwrap();

      toast.success(t("auctions.canceledSuccessfully"));
      closeModal();
    } catch (error) {
      if (typeof error === "object" && error && "data" in error) {
        const err = error as { data?: { message?: string } };
        setError(err.data?.message ?? "Unknown error");
      } else {
        setError("Unexpected error");
      }
    }
  };

  return (
    <FormContainer title={t("auctions.cancel")} isLoading={isLoading}>
      <div className="mb-6">{error && <ErrorMessage message={error} />}</div>

      <div className="flex justify-between gap-10">
        <div className="w-full">
          <Button variant="neutral" onClick={closeModal}>
            {t("common.close")}
          </Button>
        </div>
        <div className="w-full">
          <Button variant="danger" onClick={handleCancelAuction}>
            {t("common.confirm")}
          </Button>
        </div>
      </div>
    </FormContainer>
  );
};
