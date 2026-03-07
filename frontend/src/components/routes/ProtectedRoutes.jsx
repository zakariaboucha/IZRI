import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/userContext.jsx";

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  // ➤ خليها تستنى حتى يتحدد state ديال user
  if (loading) return <div>Loading...</div>;

  // ➤ إذا ماكاينش user → login
  if (!user) return <Navigate to="/login" replace />;

  // ➤ إذا role محدد وما متطابقش
  if (role && user.role !== role)
    return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />;

  return children;
}