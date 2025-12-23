import type { ChildrenProps } from "../../../types/ChildrenProps.types";
import { Modal } from "../../molecules/Modal";
import { PaymentForm } from "../../molecules/payment/PaymentForm";

export const PaymentModal = ({ children }: ChildrenProps) => {
  return (
    <div>
      <Modal title={children} variant="header" className="mx-auto">
        <PaymentForm />
      </Modal>
    </div>
  );
};
