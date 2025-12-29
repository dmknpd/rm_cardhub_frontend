import { useNavigate } from "react-router-dom";

import { Button } from "../../atoms/Button";
import { useAppDispatch } from "../../../store/hooks";
import { useLogoutUserMutation } from "../../../services/api/auth/auth.api";
import { clearAuth } from "../../../store/auth/auth.slice";
import { baseApi } from "../../../services/api/api";
import clsx from "clsx";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface LogoutButtonProps {
  className?: string;
}

export const LogoutButton = ({ className }: LogoutButtonProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [logoutUser] = useLogoutUserMutation();

  const { t } = useI18n();

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
    } catch (error) {
      console.error("Logout error: ", error);
    } finally {
      dispatch(clearAuth());
      dispatch(baseApi.util.resetApiState());
      navigate("/");
    }
  };

  return (
    <Button
      variant="header"
      className={clsx("text-sm lg:text-base", className)}
      onClick={handleLogout}
    >
      {t("auth.logout")}
    </Button>
  );
};
