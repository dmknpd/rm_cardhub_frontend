import clsx from "clsx";
import { RegisterForm } from "../../molecules/auth/RegisterForm";
import { ActionModal } from "../ActionModal";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface RegisterModalProps {
  className?: string;
}

export const RegisterModal = ({ className }: RegisterModalProps) => {
  const { t } = useI18n();

  return (
    <ActionModal
      title={t("auth.register")}
      ActionComponent={RegisterForm}
      className={clsx("mx-auto", className)}
    />
  );
};
