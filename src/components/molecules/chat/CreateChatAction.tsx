import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import { ErrorMessage } from "../../atoms/ErrorMessage";
import { useState } from "react";
import type { CloseModalProp } from "../Modal";
import { useCreateChatMutation } from "../../../services/api/chat/chat.api";
import { useNavigate } from "react-router-dom";
import type { User } from "../../../types/user/user.type";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface CreateChatActionProps extends CloseModalProp {
  user: User;
}

export const CreateChatAction = ({
  user,
  closeModal,
}: CreateChatActionProps) => {
  const { t } = useI18n();

  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const [createChat, { isLoading }] = useCreateChatMutation();

  const handleCreate = async () => {
    try {
      const { data } = await createChat({ targetUserId: user.id }).unwrap();

      if (data) {
        closeModal();
        navigate("/chats", { state: { chatId: data.id } });
      }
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
      title={t("chat.openChat", { name: user.login })}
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
          <Button variant="accent" onClick={handleCreate}>
            {t("common.open")}
          </Button>
        </div>
      </div>
    </FormContainer>
  );
};
