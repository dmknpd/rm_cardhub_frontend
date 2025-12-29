import { useI18n } from "../../../hooks/i18n/useI18n";
import { CreateChatForm } from "../../molecules/chat/CreateChatForm";
import { ActionModal } from "../ActionModal";

export const CreateChatModal = () => {
  const { t } = useI18n();

  return (
    <div>
      <ActionModal
        title={t("chats.createChat")}
        variant="accent"
        ActionComponent={CreateChatForm}
      />
    </div>
  );
};
