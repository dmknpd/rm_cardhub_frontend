import { GoogleAuthButton } from "../../atoms/auth/GoogleAuthButton";

interface ExternalAuthButtonsProps {
  label?: string;
}

export const ExternalAuthButtons = ({
  label = "or sign in with",
}: ExternalAuthButtonsProps) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="divider">{label}</div>
      <div className="flex flex-col gap-4">
        <GoogleAuthButton />
      </div>
    </div>
  );
};
