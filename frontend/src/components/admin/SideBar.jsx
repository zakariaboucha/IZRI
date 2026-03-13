import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { 
  FiHome, FiUsers, FiSettings, 
  FiBox, FiShoppingCart, FiCalendar, FiActivity, FiTag,
  FiPackage, FiPercent, FiGift, FiChevronDown, FiBell
} from "react-icons/fi";

export default function Sidebar({ collapsed }) {
  const [inventoryOpen, setInventoryOpen] = useState(false);
  const location = useLocation();

  const isInventoryActive = location.pathname.startsWith('/admin/stock') || 
                            location.pathname.startsWith('/admin/low-stock') || 
                            location.pathname.startsWith('/admin/stock-movements');

  const linkClass = ({ isActive }) =>
    `group relative flex items-center gap-3 px-3 py-2.5 mx-3 rounded-xl transition-all duration-200 
     ${isActive 
        ? "bg-blue-600 text-white shadow-md shadow-blue-500/20 font-medium" 
        : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2D3139] hover:text-gray-900 dark:hover:text-gray-100"}
     `;

  const subLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 text-sm
     ${isActive 
        ? "text-blue-600 dark:text-blue-400 font-semibold bg-blue-50 dark:bg-blue-900/10" 
        : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-[#2D3139]"}
    `;

  return (
    <aside className={`
      ${collapsed ? "w-20" : "w-64"}
      bg-white dark:bg-[#1C1F26]
      border-r border-gray-200/60 dark:border-gray-800/60
      transition-all duration-300 ease-in-out
      flex flex-col
      z-40 h-screen sticky top-0
    `}>

      {/* Brand */}
      <div className="p-6 h-20 flex items-center">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
            <span className="text-white font-bold text-lg">I</span>
          </div>
          {!collapsed && (
            <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
              IZRIACT
            </span>
          )}
        </div>
      </div>

      <nav className="flex-1 space-y-1.5 px-0 overflow-y-auto custom-scrollbar pt-2">
        <div className="px-6 mb-2">
          <p className={`text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 ${collapsed ? 'text-center' : ''}`}>
            Management
          </p>
        </div>

        <NavLink to="/admin" end className={linkClass}>
          {({ isActive }) => (
            <>
              <FiHome size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
              {!collapsed && <span className="text-sm tracking-wide">Dashboard</span>}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/products" className={linkClass}>
          {({ isActive }) => (
            <>
              <FiBox size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
              {!collapsed && <span className="text-sm tracking-wide">Products</span>}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/categories" className={linkClass}>
          {({ isActive }) => (
            <>
              <FiTag size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
              {!collapsed && <span className="text-sm tracking-wide">Categories</span>}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/offers" className={linkClass}>
          {({ isActive }) => (
            <>
              <FiPercent size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
              {!collapsed && <span className="text-sm tracking-wide">Offers</span>}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/coupons" className={linkClass}>
          {({ isActive }) => (
            <>
              <FiGift size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
              {!collapsed && <span className="text-sm tracking-wide">Coupons</span>}
            </>
          )}
        </NavLink>

        {/* Inventory Group */}
        <div className="px-3">
          <button
            onClick={() => setInventoryOpen(!inventoryOpen)}
            className={`w-full group flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 
              ${isInventoryActive ? "bg-gray-100/80 dark:bg-gray-800/40 text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#2D3139] hover:text-gray-900 dark:hover:text-gray-100"}`}
          >
            <div className="flex items-center gap-3">
              <FiPackage size={18} className={isInventoryActive ? "text-blue-600 dark:text-blue-400" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"} />
              {!collapsed && <span className="text-sm tracking-wide font-medium">Inventory</span>}
            </div>
            {!collapsed && (
              <FiChevronDown 
                size={14} 
                className={`transition-transform duration-300 ${inventoryOpen || isInventoryActive ? 'rotate-180' : ''}`} 
              />
            )}
          </button>
          
          {(!collapsed && (inventoryOpen || isInventoryActive)) && (
            <div className="mt-1 ml-4 space-y-1 border-l-2 border-gray-100 dark:border-gray-800 pl-3 py-1">
              <NavLink to="/admin/stock" className={subLinkClass}>
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40"></span>
                Stock List
              </NavLink>
              
              <NavLink to="/admin/low-stock" className={subLinkClass}>
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40"></span>
                Low Stock
              </NavLink>
              
              <NavLink to="/admin/stock-movements" className={subLinkClass}>
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40"></span>
                Stock Movements
              </NavLink>
            </div>
          )}
        </div>

        <div className="px-6 mt-6 mb-2 pt-4 border-t border-gray-100 dark:border-gray-800/60">
          <p className={`text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 ${collapsed ? 'text-center' : ''}`}>
            Operations
          </p>
        </div>

        <NavLink to="/admin/orders" className={linkClass}>
          {({ isActive }) => (
            <>
              <FiShoppingCart size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
              {!collapsed && <span className="text-sm tracking-wide">Orders</span>}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/users" className={linkClass}>
          {({ isActive }) => (
            <>
              <FiUsers size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
              {!collapsed && <span className="text-sm tracking-wide">Users</span>}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/appointments" className={linkClass}>
          {({ isActive }) => (
            <>
              <FiCalendar size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
              {!collapsed && <span className="text-sm tracking-wide">Appointments</span>}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/notifications" className={linkClass}>
          {({ isActive }) => (
            <>
              <FiBell size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
              {!collapsed && <span className="text-sm tracking-wide">Notifications</span>}
            </>
          )}
        </NavLink>

        <NavLink to="/admin/tests" className={linkClass}>
          {({ isActive }) => (
            <>
              <FiActivity size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
              {!collapsed && <span className="text-sm tracking-wide">Vision Tests</span>}
            </>
          )}
        </NavLink>

        <div className="pt-4 mt-6 px-3 border-t border-gray-100 dark:border-gray-800/60">
          <NavLink to="/admin/settings" className={linkClass}>
            {({ isActive }) => (
              <>
                <FiSettings size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors"}/>
                {!collapsed && <span className="text-sm tracking-wide">Settings</span>}
              </>
            )}
          </NavLink>
        </div>
      </nav>

      {/* Footer Info */}
      {!collapsed && (
        <div className="p-4 m-4 bg-blue-600/5 dark:bg-blue-500/5 rounded-2xl border border-blue-100 dark:border-blue-900/20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <FiActivity size={14} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900 dark:text-white">Pro Plan</p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 italic">Renewal: Oct 2026</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}