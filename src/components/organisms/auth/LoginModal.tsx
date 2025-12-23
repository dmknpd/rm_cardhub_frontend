import clsx from "clsx";
import { LoginForm } from "../../molecules/auth/LoginForm";
import { ActionModal } from "../ActionModal";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface LoginModalProps {
  className?: string;
}

export const LoginModal = ({ className }: LoginModalProps) => {
  const { t } = useI18n();

  return (
    <ActionModal
      title={t("auth.login")}
      ActionComponent={LoginForm}
      className={clsx("mx-auto", className)}
    />
  );
};
