import { CreateCardSetForm } from "../../molecules/card-set/CreateCardSetForm";
import { Modal } from "../../molecules/Modal";

export const CreateCardSetModal = () => {
  return (
    <div>
      <Modal title="Create Card Set" variant="accent">
        <CreateCardSetForm />
      </Modal>
    </div>
  );
};
