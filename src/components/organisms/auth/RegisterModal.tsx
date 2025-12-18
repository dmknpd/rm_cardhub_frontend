import clsx from "clsx";
import { RegisterForm } from "../../molecules/auth/RegisterForm";
import { ActionModal } from "../ActionModal";

interface RegisterModalProps {
  className?: string;
}

export const RegisterModal = ({ className }: RegisterModalProps) => {
  return (
    <ActionModal
      title="Register"
      ActionComponent={RegisterForm}
      className={clsx("mx-auto", className)}
    />
  );
};
