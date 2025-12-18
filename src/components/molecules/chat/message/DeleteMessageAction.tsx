import toast from "react-hot-toast";
import { Button } from "../../../atoms/Button";
import { FormContainer } from "../../FormContainer";
import type { CloseModalProp } from "../../Modal";

interface DeleteMessageActionProps extends CloseModalProp {
  handleDeleteMessage: () => void;
}

export const DeleteMessageAction = ({
  handleDeleteMessage,
  closeModal,
}: DeleteMessageActionProps) => {
  const handleDelete = () => {
    handleDeleteMessage();
    closeModal();

    toast.success("Message successfully deleted!");
  };

  return (
    <FormContainer title={`Delete Message?`}>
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
