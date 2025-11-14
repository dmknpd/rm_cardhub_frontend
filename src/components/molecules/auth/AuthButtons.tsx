import { LoginModal } from "../../organisms/auth/LoginModal";
import { RegisterModal } from "../../organisms/auth/RegisterModal";
import { UserBalance } from "../user/UserBalance";
import { LogoutButton } from "./LogoutButton";

interface AuthButtonsProps {
  isLoggedIn: boolean;
}

export const AuthButtons = ({ isLoggedIn }: AuthButtonsProps) =>
  isLoggedIn ? (
    <>
      <UserBalance />
      <LogoutButton />
    </>
  ) : (
    <>
      <LoginModal />
      <RegisterModal />
    </>
  );
