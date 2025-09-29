import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
// import { useSession } from "@/hooks/useSession";

type AuthProps = {
  children: ReactNode;
};
export default function AuthRoute({ children }: AuthProps) {
  //   const { isAuthenticated, loading } = useSession();
  const token = localStorage.getItem("token");
  const isAuthenticated = token;
  const loading = false;

  const location = useLocation();

  if (loading) return <div>Loading...</div>;
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  return children;
}
