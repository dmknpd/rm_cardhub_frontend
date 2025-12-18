import { useNavigate } from "react-router-dom";

import { Button } from "../../atoms/Button";
import { useAppDispatch } from "../../../store/hooks";
import { useLogoutUserMutation } from "../../../services/api/auth/auth.api";
import { clearAuth } from "../../../store/auth/auth.slice";
import { baseApi } from "../../../services/api/api";
import toast from "react-hot-toast";
import clsx from "clsx";

interface LogoutButtonProps {
  className?: string;
}

export const LogoutButton = ({ className }: LogoutButtonProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [logoutUser] = useLogoutUserMutation();

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
    } catch (error) {
      console.error("Logout error: ", error);
    } finally {
      dispatch(clearAuth());
      dispatch(baseApi.util.resetApiState());
      navigate("/");
      toast.success("Logged out successfully!");
    }
  };

  return (
    <Button
      variant="header"
      className={clsx("text-sm lg:text-base", className)}
      onClick={handleLogout}
    >
      Logout
    </Button>
  );
};
