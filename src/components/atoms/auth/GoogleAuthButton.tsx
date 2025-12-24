import { BACKEND_HOST } from "../../../config/config";
import { Button } from "../Button";
import { GoogleIcon } from "./GoogleIcon";

export const GoogleAuthButton = () => {
  const handleLogin = () => {
    window.location.href = `${BACKEND_HOST}/auth/google/login`;
  };

  return (
    <Button variant="neutral" onClick={handleLogin}>
      <GoogleIcon /> Google
    </Button>
  );
};
