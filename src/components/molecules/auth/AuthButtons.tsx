import { LoginModal } from "../../organisms/auth/LoginModal";
import { RegisterModal } from "../../organisms/auth/RegisterModal";
import { PaymentModal } from "../../organisms/payment/PaymentModal";
import { UserBalance } from "../user/UserBalance";
import { LogoutButton } from "./LogoutButton";

interface AuthButtonsProps {
  isLoggedIn: boolean;
  className?: string;
}

export const AuthButtons = ({ isLoggedIn, className }: AuthButtonsProps) =>
  isLoggedIn ? (
    <>
      <PaymentModal>
        <UserBalance className={className} />
      </PaymentModal>
      <LogoutButton className={className} />
    </>
  ) : (
    <>
      <LoginModal className={className} />
      <RegisterModal className={className} />
    </>
  );
