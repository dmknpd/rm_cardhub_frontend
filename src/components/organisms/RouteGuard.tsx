import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/auth/useAuth";

interface RouteGuardProps {
  type: "protected" | "admin";
}

const RouteGuard = ({ type }: RouteGuardProps) => {
  const { accessToken, isAuthLoading, role } = useAuth();

  if (isAuthLoading) {
    return null;
  }

  if (type === "protected" && !accessToken) return <Navigate to="/" replace />;

  if (type === "admin" && role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RouteGuard;
