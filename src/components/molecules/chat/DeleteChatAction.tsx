import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { useState } from "react";
import toast from "react-hot-toast";
import type { CloseModalProp } from "../Modal";
import type { Chat } from "../../../types/chat/chat.type";
import { useDeleteChatMutation } from "../../../services/api/chat/chat.api";
import { useNavigate } from "react-router-dom";

interface DeleteChatActionProps extends CloseModalProp {
  chat: Chat;
}

export const DeleteChatAction = ({
  chat,
  closeModal,
}: DeleteChatActionProps) => {
  const [error, setError] = useState<string | null>(null);
  const [deleteChat, { isLoading }] = useDeleteChatMutation();
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      await deleteChat(chat.id).unwrap();

      closeModal();
      toast.success(`Chat deleted successfully!`);

      navigate("/chats", { state: { chatId: null } });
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
    <FormContainer title={`Delete Chat?`} isLoading={isLoading}>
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
