import { CreateCardForm } from "../../molecules/card/CreateCardForm";
import { Modal } from "../../molecules/Modal";

export const CreateCardModal = () => {
  return (
    <div>
      <Modal title="Create Card" variant="accent">
        <CreateCardForm />
      </Modal>
    </div>
  );
};
