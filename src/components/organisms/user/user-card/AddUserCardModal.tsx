import { useI18n } from "../../../../hooks/i18n/useI18n";
import { AddUserCardForm } from "../../../molecules/user/user-card/AddUserCardForm";
import { ActionModal } from "../../ActionModal";

interface AddUserCardModalProps {
  userId: number;
}

export const AddUserCardModal = ({ userId }: AddUserCardModalProps) => {
  const { t } = useI18n();

  return (
    <div>
      <ActionModal
        title={t("userCards.addCard")}
        variant="accent"
        ActionComponent={AddUserCardForm}
        actionProps={{ userId }}
      />
    </div>
  );
};
