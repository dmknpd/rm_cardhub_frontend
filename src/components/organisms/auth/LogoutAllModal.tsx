import { ActionModal } from "../ActionModal";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { LogoutAllButton } from "../../molecules/auth/LogoutAllButton";

export const LogoutAllModal = () => {
  const { t } = useI18n();

  return (
    <ActionModal
      className="mt-4"
      title={t("auth.logoutAll")}
      ActionComponent={LogoutAllButton}
      variant="danger"
    />
  );
};
