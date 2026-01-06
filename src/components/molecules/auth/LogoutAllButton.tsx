import { useNavigate } from "react-router-dom";
import { Button } from "../../atoms/Button";
import { FormContainer } from "../FormContainer";
import type { CloseModalProp } from "../Modal";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { useAppDispatch } from "../../../store/hooks";
import { useLogoutAllMutation } from "../../../services/api/auth/auth.api";
import { baseApi } from "../../../services/api/api";
import { clearAuth } from "../../../store/auth/auth.slice";

export const LogoutAllButton = ({ closeModal }: CloseModalProp) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [logoutAll] = useLogoutAllMutation();

  const { t } = useI18n();

  const handleLogout = async () => {
    try {
      await logoutAll().unwrap();
    } catch (error) {
      console.error("Logout error: ", error);
    } finally {
      dispatch(clearAuth());
      dispatch(baseApi.util.resetApiState());
      navigate("/");
    }
  };

  return (
    <FormContainer title={`${t("auth.logoutAll")}?`}>
      <div className="flex justify-between gap-10">
        <div className="w-full">
          <Button variant="neutral" onClick={closeModal}>
            {t("common.cancel")}
          </Button>
        </div>
        <div className="w-full">
          <Button variant="danger" onClick={handleLogout}>
            {t("common.confirm")}
          </Button>
        </div>
      </div>
    </FormContainer>
  );
};
