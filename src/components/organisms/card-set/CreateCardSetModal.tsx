import { CreateCardSetForm } from "../../molecules/card-set/CreateCardSetForm";
import { Modal } from "../../molecules/Modal";

export const CreateCardSetModal = () => {
  return (
    <Modal title="Create Card Set" variant="accent">
      <CreateCardSetForm />
    </Modal>
  );
};
