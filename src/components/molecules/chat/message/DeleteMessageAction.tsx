import toast from "react-hot-toast";
import { Button } from "../../../atoms/Button";
import { FormContainer } from "../../FormContainer";
import type { CloseModalProp } from "../../Modal";
import { useI18n } from "../../../../hooks/i18n/useI18n";

interface DeleteMessageActionProps extends CloseModalProp {
  handleDeleteMessage: () => void;
}

export const DeleteMessageAction = ({
  handleDeleteMessage,
  closeModal,
}: DeleteMessageActionProps) => {
  const { t } = useI18n();

  const handleDelete = () => {
    handleDeleteMessage();
    closeModal();

    toast.success(t("chats.messageDeletedSuccessfully"));
  };

  return (
    <FormContainer title={`Delete Message?`}>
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
