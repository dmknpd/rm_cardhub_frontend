import { useState } from "react";
import toast from "react-hot-toast";

import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { Button } from "../../atoms/Button";
import type { CloseModalProp } from "../Modal";
import type { CardSet } from "../../../types/card-set/card-set.type";
import { useDeleteCardSetMutation } from "../../../services/api/card-set/card-set.api";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface DeleteCardSetActionProps extends CloseModalProp {
  cardSet: CardSet;
}

export const DeleteCardSetAction = ({
  cardSet,
  closeModal,
}: DeleteCardSetActionProps) => {
  const { t } = useI18n();

  const [error, setError] = useState<string | null>(null);
  const [deleteCardSet, { isLoading }] = useDeleteCardSetMutation();

  const handleDelete = async () => {
    try {
      await deleteCardSet(cardSet.id).unwrap();

      closeModal();

      toast.success(t("cardSets.deletedSuccessfully", { name: cardSet.name }));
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
    <FormContainer
      title={t("cardSets.delete", { name: cardSet.name })}
      isLoading={isLoading}
    >
      <div className="mb-6">{error && <ErrorMessage message={error} />}</div>

      <div className="flex justify-between gap-10">
        <div className="w-full">
          <Button variant="neutral" onClick={closeModal}>
            {t("common.cancel")}
          </Button>
        </div>
        <div className="w-full">
          <Button variant="danger" onClick={handleDelete}>
            {t("common.delete")}
          </Button>
        </div>
      </div>
    </FormContainer>
  );
};
