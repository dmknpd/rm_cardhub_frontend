import { RegisterForm } from "../../molecules/auth/RegisterForm";
import { Modal } from "../../molecules/Modal";

export const RegisterModal = () => {
  return (
    <Modal title="Register">
      <RegisterForm />
    </Modal>
  );
};
