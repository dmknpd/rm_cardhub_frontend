import { RegisterForm } from "../../molecules/auth/RegisterForm";
import { ActionModal } from "../ActionModal";

export const RegisterModal = () => {
  return <ActionModal title="Register" ActionComponent={RegisterForm} />;
};
