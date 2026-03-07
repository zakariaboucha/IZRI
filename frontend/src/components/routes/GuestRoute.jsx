
import { Navigate } from "react-router-dom";
import  { useAuth } from "../../context/userContext.jsx";


export default function GuestRoute({ children }) {
  const { user, loading } = useAuth();


  if (loading) 
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  // إذا user مسجل → redirect للـ dashboar

if (user) {
  return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} />;
}
  // إلا ما مسجلش → خلي children يظهر
  return children;
}