import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Проверка авторизации...</div>;
  }

  return user?.email && user.status !== "blocked" ? (
    <Outlet />
  ) : (
    <Navigate to="/" replace />
  );
}
