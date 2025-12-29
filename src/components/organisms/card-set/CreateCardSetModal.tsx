import { useI18n } from "../../../hooks/i18n/useI18n";
import { CreateCardSetForm } from "../../molecules/card-set/CreateCardSetForm";
import { Modal } from "../../molecules/Modal";

export const CreateCardSetModal = () => {
  const { t } = useI18n();

  return (
    <div>
      <Modal title={t("cardSets.createCardSet")} variant="accent">
        <CreateCardSetForm />
      </Modal>
    </div>
  );
};
