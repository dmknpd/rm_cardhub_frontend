import { useI18n } from "../../../hooks/i18n/useI18n";
import { CreateCardForm } from "../../molecules/card/CreateCardForm";
import { Modal } from "../../molecules/Modal";

export const CreateCardModal = () => {
  const { t } = useI18n();

  return (
    <div>
      <Modal title={t("cards.createCard")} variant="accent">
        <CreateCardForm />
      </Modal>
    </div>
  );
};
