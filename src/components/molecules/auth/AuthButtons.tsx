import { Button } from "../../atoms/Button";
import { LoginModal } from "../../organisms/auth/LoginModal";
import { RegisterModal } from "../../organisms/auth/RegisterModal";

interface AuthButtonsProps {
  login: string | null;
  handleLogout: () => void;
}

export const AuthButtons = ({ login, handleLogout }: AuthButtonsProps) =>
  login ? (
    <Button variant="header" className="text-base" onClick={handleLogout}>
      Logout
    </Button>
  ) : (
    <>
      <LoginModal />
      <RegisterModal />
    </>
  );
