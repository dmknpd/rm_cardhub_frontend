import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { useState } from "react";
import toast from "react-hot-toast";
import type { CloseModalProp } from "../Modal";
import type { Chat } from "../../../types/chat/chat.type";
import { useNavigate } from "react-router-dom";
import { useChatSocket } from "../../../hooks/websocket/useChatSocket";

interface DeleteChatActionProps extends CloseModalProp {
  chat: Chat;
}

export const DeleteChatAction = ({
  chat,
  closeModal,
}: DeleteChatActionProps) => {
  const [error, setError] = useState<string | null>(null);
  const { deleteChat } = useChatSocket(chat.id);
  const navigate = useNavigate();

  const handleDelete = () => {
    try {
      deleteChat(chat.id);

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
    <FormContainer title={`Delete Chat?`}>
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
