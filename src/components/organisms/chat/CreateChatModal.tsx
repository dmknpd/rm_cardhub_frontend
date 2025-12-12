import { CreateChatForm } from "../../molecules/chat/CreateChatForm";
import { ActionModal } from "../ActionModal";

export const CreateChatModal = () => {
  return (
    <div>
      <ActionModal
        title="Create Chat"
        variant="accent"
        ActionComponent={CreateChatForm}
      />
    </div>
  );
};
