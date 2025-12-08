import { useNavigate } from "react-router-dom";
import { useDeleteCardMutation } from "../../../services/api/card/card.api";
import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { useState } from "react";
import toast from "react-hot-toast";
import type { Card } from "../../../types/card/card.type";
import type { CloseModalProp } from "../Modal";

interface DeleteCardActionProps extends CloseModalProp {
  card: Card;
}

export const DeleteCardAction = ({
  card,
  closeModal,
}: DeleteCardActionProps) => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [deleteCard, { isLoading }] = useDeleteCardMutation();

  const handleDelete = async () => {
    try {
      await deleteCard(card.id).unwrap();

      navigate(`/cards`);
      toast.success(`Card "${card.name}" deleted successfully!`);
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
    <FormContainer title={`Delete "${card.name}" Card?`} isLoading={isLoading}>
      <div className="mb-6">{error && <ErrorMessage message={error} />}</div>

      <div className="flex justify-between gap-10">
        <div className="w-full">
          <Button variant="neutral" onClick={closeModal}>
            Cancel
          </Button>
        </div>
        <div className="w-full">
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>
    </FormContainer>
  );
};
