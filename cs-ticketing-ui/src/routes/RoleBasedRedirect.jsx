import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function RoleBasedRedirect() {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  switch (user.role) {
    case "Admin":
      return <Navigate to="/admin/dashboard" replace />;
    case "Agent":
      return <Navigate to="/agent/dashboard" replace />;
    case "Customer":
      return <Navigate to="/customer/dashboard" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
}
