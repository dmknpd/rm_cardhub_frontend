import { GoogleAuthButton } from "../../atoms/auth/GoogleAuthButton";

interface ExternalAuthButtonsProps {
  label: string;
}

export const ExternalAuthButtons = ({ label }: ExternalAuthButtonsProps) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="divider light:before:bg-black/30 light:after:bg-black/30">
        {label}
      </div>
      <div className="flex flex-col gap-4">
        <GoogleAuthButton />
      </div>
    </div>
  );
};
