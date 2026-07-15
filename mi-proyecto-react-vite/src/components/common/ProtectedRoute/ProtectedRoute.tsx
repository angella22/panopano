import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { LoadingFallback } from "../LoadingFallback/LoadingFallback";

export function ProtectedRoute() {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem("panorama-auth");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setIsAuthenticated(Boolean(parsed?.isAuthenticated));
      } catch {
        setIsAuthenticated(false);
      }
    }
    setReady(true);
  }, []);

  if (!ready) {
    return <LoadingFallback message="Comprobando sesión" />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
