
import { NavLink, Outlet,  } from "react-router-dom";
import BackAxios from "../api/axios";
import  { useAuth } from "../context/userContext.jsx";

export default function UserLayout() {
  const {user,logout} = useAuth();

  

  return (
    <div className="min-h-screen flex bg-black-100">

      {/* 🔹 Sidebar */}
      <aside className="w-64 bg-white shadow-lg hidden md:block">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-blue-600">Dashboard</h2>
        </div>
      <div className="p-6 border-b flex flex-col items-center">
          {/* Profile Photo */}
          <div className="w-24 h-24 rounded-full overflow-hidden mb-2">
            {user.photo ? (
              <img
                src={`${import.meta.env.VITE_API_URL}/storage/${user.photo}`}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : ''}
          </div>

          <h2 className="text-lg font-bold text-gray-700">{user.name}</h2>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
       <nav className="p-4 space-y-2">
  <NavLink
    to="/dashboard"
    end
    className={({ isActive }) =>
      `block px-4 py-2 rounded-lg transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "text-gray-700 hover:bg-gray-100"
      }`
    }
  >
    Overview
  </NavLink>

  <NavLink
    to="/dashboard/profile"
    className={({ isActive }) =>
      `block px-4 py-2 rounded-lg transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "text-gray-700 hover:bg-gray-100"
      }`
    }
  >
    Profile
  </NavLink>

  <NavLink
    to="/dashboard/settings"
    className={({ isActive }) =>
      `block px-4 py-2 rounded-lg transition ${
        isActive
          ? "bg-blue-600 text-white"
          : "text-gray-700 hover:bg-gray-100"
      }`
    }
  >
    Settings
  </NavLink>

  <button
    onClick={logout}
    className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg"
  >
    Logout
  </button>
</nav>
      </aside>

      {/* 🔹 Main Content */}
      <div className="flex-1 flex flex-col">

        {/* 🔹 Top Navbar */}
        <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
          <h1 className="text-lg font-semibold text-gray-700">
            Welcome, {user.name}
          </h1>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </header>

        {/* 🔹 Page Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
