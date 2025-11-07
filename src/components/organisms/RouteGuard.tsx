import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/auth/useAuth";

interface RouteGuardProps {
  type: "protected" | "guest";
}

const RouteGuard = ({ type }: RouteGuardProps) => {
  const { accessToken } = useAuth();

  if (type === "protected" && !accessToken)
    return <Navigate to="/login" replace />;

  if (type === "guest" && accessToken) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default RouteGuard;
