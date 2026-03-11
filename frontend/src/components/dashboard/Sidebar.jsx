import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, User, Settings, LogOut, ChevronLeft, ChevronRight, Menu, Bell, ShoppingBag, Calendar } from 'lucide-react';
import { useAuth } from '../../context/userContext';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
    const { user, logout } = useAuth();
    const isMobile = window.innerWidth < 768;

    const navLinks = [
        { name: 'Overview', path: '/dashboard', end: true, icon: LayoutDashboard },
        { name: 'Profile', path: '/dashboard/profile', icon: User },
        { name: 'My Orders', path: '/dashboard/orders', icon: ShoppingBag },
        { name: 'My Appointments', path: '/dashboard/appointments', icon: Calendar },
        { name: 'Settings', path: '/dashboard/settings', icon: Settings },
    ];

    const sidebarVariants = {
        expanded: { width: '16rem', transition: { duration: 0.3, ease: 'easeInOut' } },
        collapsed: { width: isMobile ? '0' : '5rem', transition: { duration: 0.3, ease: 'easeInOut' } },
    };

    return (
        <motion.aside
            variants={sidebarVariants}
            initial="expanded"
            animate={isCollapsed ? 'collapsed' : 'expanded'}
            className="relative h-screen glass border-r border-gray-200 dark:border-gray-800 flex flex-col z-40 overflow-hidden"
        >
            {/* 🔹 Logo / Branding */}
            <div className="p-6 flex items-center justify-between border-b border-gray-200/50 dark:border-gray-800/50">
                <AnimatePresence>
                    {!isCollapsed && (
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 truncate"
                        >
                            IZRIACT
                        </motion.h2>
                    )}
                </AnimatePresence>
                {!isMobile && (
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                        {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                    </button>
                )}
            </div>

            {/* 🔹 User Profile Preview */}
            <div className={`p-6 border-b border-gray-200/50 dark:border-gray-800/50 flex flex-col items-center ${isCollapsed ? 'hidden' : 'flex'}`}>
                <motion.div whileHover={{ scale: 1.05 }} className="w-20 h-20 rounded-full overflow-hidden mb-3 border-4 border-white dark:border-gray-800 shadow-lg">
                    {user?.photo ? (
                        <img src={`${import.meta.env.VITE_API_URL}/storage/${user.photo}`} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-2xl font-bold">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                    )}
                </motion.div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 truncate w-full text-center">{user?.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate w-full text-center">{user?.email}</p>
            </div>

            {/* 🔹 Navigation Links */}
            <nav className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-2">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        end={link.end}
                        className={({ isActive }) => `
              relative flex items-center px-4 py-3 rounded-xl transition-all duration-300 group overflow-hidden
              ${isActive
                                ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 font-semibold'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                            }
            `}
                    >
                        {({ isActive }) => (
                            <>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-r-md"
                                    />
                                )}
                                <link.icon size={20} className={`${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 group-hover:text-blue-500'} min-w-[20px]`} />
                                <AnimatePresence>
                                    {!isCollapsed && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, w: 0 }}
                                            className="ml-4 whitespace-nowrap"
                                        >
                                            {link.name}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* 🔹 Logout Button */}
            <div className="p-4 border-t border-gray-200/50 dark:border-gray-800/50">
                <button
                    onClick={logout}
                    className="w-full flex items-center justify-center sm:justify-start px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all group"
                >
                    <LogOut size={20} className="min-w-[20px] group-hover:scale-110 transition-transform" />
                    <AnimatePresence>
                        {!isCollapsed && (
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="ml-4 font-medium whitespace-nowrap"
                            >
                                Logout
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
