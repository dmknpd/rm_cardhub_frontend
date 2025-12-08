import { AddUserCardForm } from "../../../molecules/user/user-card/AddUserCardForm";
import { ActionModal } from "../../ActionModal";

export const AddUserCardModal = () => {
  return (
    <ActionModal
      title="Add User Card"
      variant="accent"
      ActionComponent={AddUserCardForm}
    />
  );
};
