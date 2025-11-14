import { LoginForm } from "../../molecules/auth/LoginForm";
import { ActionModal } from "../ActionModal";

export const LoginModal = () => {
  return <ActionModal title="Login" ActionComponent={LoginForm} />;
};
