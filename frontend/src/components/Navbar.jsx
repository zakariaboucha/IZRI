import { useAuth } from "../context/userContext.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">MyApp</h1>

      <button
        className="md:hidden"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      <div className={`${open ? "block" : "hidden"} md:flex gap-6`}>
        {user?.role === "user" && (
          <Link to="/dashboard">Dashboard</Link>
        )}

        {user?.role === "admin" && (
          <Link to="/admin">Admin Panel</Link>
        )}

        {user && (
          <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}