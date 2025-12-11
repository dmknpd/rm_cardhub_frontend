import { AddUserCardForm } from "../../../molecules/user/user-card/AddUserCardForm";
import { ActionModal } from "../../ActionModal";

interface AddUserCardModalProps {
  userId: number;
}

export const AddUserCardModal = ({ userId }: AddUserCardModalProps) => {
  return (
    <div>
      <ActionModal
        title="Add User Card"
        variant="accent"
        ActionComponent={AddUserCardForm}
        actionProps={{ userId }}
      />
    </div>
  );
};
