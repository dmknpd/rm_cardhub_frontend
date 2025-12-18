import clsx from "clsx";
import { LoginForm } from "../../molecules/auth/LoginForm";
import { ActionModal } from "../ActionModal";

interface LoginModalProps {
  className?: string;
}

export const LoginModal = ({ className }: LoginModalProps) => {
  return (
    <ActionModal
      title="Login"
      ActionComponent={LoginForm}
      className={clsx("mx-auto", className)}
    />
  );
};
