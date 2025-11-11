import { LoginForm } from "../../molecules/auth/LoginForm";
import { Modal } from "../../molecules/Modal";

export const LoginModal = () => {
  return (
    <Modal title="Login">
      <LoginForm />
    </Modal>
  );
};
