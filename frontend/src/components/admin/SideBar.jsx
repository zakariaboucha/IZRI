import { NavLink } from "react-router-dom";
import { 
  FiHome, FiUsers, FiSettings, 
  FiBox, FiShoppingCart, FiCalendar, FiActivity
} from "react-icons/fi";

export default function Sidebar({ collapsed }) {

  const linkClass = ({ isActive }) =>
    `relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 
     ${isActive 
        ? "text-blue-600 dark:text-blue-400 font-semibold" 
        : "text-gray-500 dark:text-gray-400 hover:text-blue-500"}
     `;

  return (
    <aside className={`
      
      ${collapsed ? "w-20" : "w-64"}
      bg-white dark:bg-gray-800
      shadow-xl
      transition-all duration-300
      flex flex-col
    `}>

      <div className="p-6 font-bold text-xl text-blue-600">
        {collapsed ? "AP" : "Admin Panel"}
      </div>

      <nav className="flex-1 space-y-2 px-2">

        <NavLink to="/admin" end className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-lg"></span>
              )}
              <FiHome />
              {!collapsed && "Dashboard"}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/products" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-lg"></span>
              )}
              <FiBox />
              {!collapsed && "Products"}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/orders" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-lg"></span>
              )}
              <FiShoppingCart />
              {!collapsed && "Orders"}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/users" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-lg"></span>
              )}
              <FiUsers />
              {!collapsed && "Users"}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/appointments" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-lg"></span>
              )}
              <FiCalendar />
              {!collapsed && "Appointments"}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/tests" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-lg"></span>
              )}
              <FiActivity />
              {!collapsed && "Tests"}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/settings" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-lg"></span>
              )}
              <FiSettings />
              {!collapsed && "Settings"}
            </>
          )}
        </NavLink>

      </nav>
    </aside>
  );
}