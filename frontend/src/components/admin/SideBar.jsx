import { NavLink } from "react-router-dom";
import { 
  FiHome, FiUsers, FiSettings, 
  FiBox, FiShoppingCart, FiCalendar, FiActivity, FiTag,
  FiPackage, FiAlertTriangle, FiTrendingUp, FiPercent, FiGift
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

        <NavLink to="/admin/categories" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-lg"></span>
              )}
              <FiTag />
              {!collapsed && "Categories"}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/offers" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-lg"></span>
              )}
              <FiPercent />
              {!collapsed && "Offers"}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/coupons" className={linkClass}>
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-lg"></span>
              )}
              <FiGift />
              {!collapsed && "Coupons"}
            </>
          )}
        </NavLink>
        {/* Inventory Dropdown */}
        <div className="relative">
          <button
            onClick={() => document.getElementById('inventory-menu').classList.toggle('hidden')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 text-gray-500 dark:text-gray-400 hover:text-blue-500"
          >
            <FiPackage />
            {!collapsed && (
              <>
                <span>Inventory</span>
                <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </>
            )}
          </button>
          
          {!collapsed && (
            <div id="inventory-menu" className="hidden ml-4 mt-1 space-y-1">
              <NavLink to="/admin/stock" className={({ isActive }) =>
                `block px-3 py-2 rounded text-sm transition-colors ${
                  isActive 
                    ? "text-blue-600 dark:text-blue-400 font-semibold bg-blue-50 dark:bg-blue-900/20" 
                    : "text-gray-600 dark:text-gray-400 hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`
              }>
                Stock List
              </NavLink>
              
              <NavLink to="/admin/low-stock" className={({ isActive }) =>
                `block px-3 py-2 rounded text-sm transition-colors ${
                  isActive 
                    ? "text-blue-600 dark:text-blue-400 font-semibold bg-blue-50 dark:bg-blue-900/20" 
                    : "text-gray-600 dark:text-gray-400 hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`
              }>
                Low Stock
              </NavLink>
              
              <NavLink to="/admin/stock-movements" className={({ isActive }) =>
                `block px-3 py-2 rounded text-sm transition-colors ${
                  isActive 
                    ? "text-blue-600 dark:text-blue-400 font-semibold bg-blue-50 dark:bg-blue-900/20" 
                    : "text-gray-600 dark:text-gray-400 hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`
              }>
                Stock Movements
              </NavLink>
            </div>
          )}
        </div>
        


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