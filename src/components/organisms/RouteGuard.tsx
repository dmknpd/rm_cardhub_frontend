import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/auth/useAuth";
import { LoadingPage } from "../templates/LoadingPage";

interface RouteGuardProps {
  type: "protected" | "admin";
}

const RouteGuard = ({ type }: RouteGuardProps) => {
  const { accessToken, isAuthLoading, role } = useAuth();
  console.log("GUARD TOKEN", accessToken);
  if (isAuthLoading) {
    return <LoadingPage />;
  }

  if (type === "protected" && !accessToken) return <Navigate to="/" replace />;

  if (type === "admin" && role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RouteGuard;
