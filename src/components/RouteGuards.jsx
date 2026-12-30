import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../stores/auth";

export function PrivateRoute() {
  const user = useAuth((s) => s.user);
  const location = useLocation();
  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location.pathname }} replace />
  );
}

export function GuestRoute() {
  const user = useAuth((s) => s.user);
  const { state } = useLocation();
  return user ? <Navigate to={state?.from ?? "/"} replace /> : <Outlet />;
}
