import { Button } from "../../../atoms/Button";
import { FormContainer } from "../../FormContainer";
import { ErrorMessage } from "../../../atoms/ErrorMessage";
import { useState } from "react";
import toast from "react-hot-toast";
import type { CloseModalProp } from "../../Modal";
import { useI18n } from "../../../../hooks/i18n/useI18n";
import type { UserCard } from "../../../../types/user/user-card/user-card.type";
import { useDeleteUserCardMutation } from "../../../../services/api/user/user-card/user-card.api";
import type { User } from "../../../../types/user/user.type";

interface DeleteUserCardActionProps extends CloseModalProp {
  user: User;
  userCard: UserCard;
}

export const DeleteUserCardAction = ({
  user,
  userCard,
  closeModal,
}: DeleteUserCardActionProps) => {
  const [error, setError] = useState<string | null>(null);
  const [deleteCard, { isLoading }] = useDeleteUserCardMutation();

  const { t } = useI18n();

  const handleDelete = async () => {
    try {
      await deleteCard({ id: user.id, userCardId: userCard.id }).unwrap();

      toast.success(
        t("userCards.deletedSuccessfully", {
          name: userCard.card.name,
          user: user.login,
        })
      );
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
      title={t("userCards.delete", {
        name: userCard.card.name,
        user: user.login,
      })}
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
