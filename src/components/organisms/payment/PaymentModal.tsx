import { CreateCardForm } from "../../molecules/card/CreateCardForm";
import { Modal } from "../../molecules/Modal";

export const PaymentModal = () => {
  return (
    <div>
      <Modal title="Get CP" variant="accent">
        <CreateCardForm />
      </Modal>
    </div>
  );
};
