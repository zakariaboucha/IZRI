import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search, Bell, Sun, Moon, Globe, ChevronDown, CheckCircle, Info, ShoppingBag, Calendar, Tag, CalendarClock, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDarkMode } from '../../context/DarkModeContext';
import { useAuth } from '../../context/userContext';
import { Link, useNavigate } from 'react-router-dom';
import { useNotifications } from '../../context/NotificationContext';

const getNotificationStyles = (type) => {
    if (!type) return { icon: Bell, color: 'text-gray-500', bg: 'bg-gray-100 dark:bg-gray-900/30' };
    if (type.includes('order')) return { icon: ShoppingBag, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' };
    if (type === 'appointment_reminder') return { icon: CalendarClock, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30' };
    if (type.includes('appointment')) return { icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' };
    if (type === 'offer') return { icon: Tag, color: 'text-rose-500', bg: 'bg-rose-100 dark:bg-rose-900/30' };
    if (type === 'stock_low') return { icon: Info, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' };
    return { icon: Info, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' };
};

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(date);
};

const NotificationDropdown = ({ onClose }) => {
    const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
    const navigate = useNavigate();
    const recent = notifications.slice(0, 5);

    const handleNotificationClick = async (n) => {
        if (!n.read_at) {
            await markAsRead(n.id);
        }
        onClose();
        let targetUrl = n.data?.url;
        
        // Handle order redirection specifically if URL is missing or to ensure it goes to specific order
        if (!targetUrl && (n.data?.title?.toLowerCase().includes("order") || n.data?.type?.toLowerCase().includes("order")) && (n.data?.order_id || n.data?.id)) {
            targetUrl = `/order/${n.data.order_id || n.data.id}`;
        }

        if (targetUrl) {
            navigate(targetUrl);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-3 w-80 rounded-2xl shadow-xl bg-white dark:bg-gray-900 ring-1 ring-black ring-opacity-5 dark:ring-white dark:ring-opacity-10 py-1 z-50"
        >
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Notifications</h3>
                    {unreadCount > 0 && (
                        <span className="px-1.5 py-0.5 text-[10px] font-bold bg-red-500 text-white rounded-full">{unreadCount}</span>
                    )}
                </div>
                {unreadCount > 0 && (
                    <button onClick={markAllAsRead} className="text-xs text-blue-600 hover:underline">Mark all read</button>
                )}
            </div>
            <div className="max-h-72 overflow-y-auto custom-scrollbar">
                {recent.length > 0 ? (
                    recent.map((n) => {
                        const { icon: Icon, color, bg } = getNotificationStyles(n.data?.type);
                        const isRead = !!n.read_at;
                        return (
                            <div
                                key={n.id}
                                onClick={() => handleNotificationClick(n)}
                                className={`px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer border-b border-gray-100 dark:border-gray-800 last:border-0 ${!isRead ? 'bg-blue-50/40 dark:bg-blue-900/10' : ''}`}
                            >
                                <div className="flex items-start gap-3">
                                    <div className={`p-2 rounded-xl ${bg} ${color} shrink-0 mt-0.5`}>
                                        <Icon size={15} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className={`text-sm truncate ${isRead ? 'text-gray-600 dark:text-gray-300' : 'font-semibold text-gray-900 dark:text-white'}`}>
                                            {n.data?.title || 'Notification'}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{n.data?.message}</p>
                                        <p className="text-[10px] text-gray-400 mt-0.5">{formatDate(n.created_at)}</p>
                                    </div>
                                    {!isRead && (
                                        <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5"></span>
                                    )}
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="p-6 text-center text-sm text-gray-500">No notifications yet</div>
                )}
            </div>
            <Link
                to="/dashboard/notifications"
                onClick={onClose}
                className="block px-4 py-2 text-center text-sm text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition rounded-b-2xl"
            >
                View all
            </Link>
        </motion.div>
    );
};

const Topbar = ({ isCollapsed, setIsCollapsed, isMobile }) => {
    const { isDarkMode, toggleDarkMode } = useDarkMode();
    const { user, logout } = useAuth();
    const { unreadCount } = useNotifications();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const notifRef = useRef(null);
    const profileRef = useRef(null);

    // Close dropdowns on click outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (notifRef.current && !notifRef.current.contains(e.target)) {
                setShowNotifications(false);
            }
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setShowProfileMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="glass sticky top-0 z-30 px-6 py-4 flex items-center justify-between border-b border-gray-200/50 dark:border-gray-800/50">

            {/* 🔹 Left Area: Menu Toggle & Title */}
            <div className="flex items-center gap-4">
                {(isMobile || isCollapsed) && (
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    >
                        <Menu size={20} className="text-gray-700 dark:text-gray-300" />
                    </button>
                )}
                <h1 className="text-xl font-bold text-gray-800 dark:text-white hidden sm:block">
                    Welcome back, {user?.name?.split(' ')[0]}!
                </h1>
            </div>

            {/* 🔹 Middle Area: Global Search */}
            <div className="hidden md:flex flex-1 max-w-md mx-6">
                <div className="relative w-full group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 dark:border-gray-700 rounded-2xl leading-5 bg-white/50 dark:bg-gray-900/50 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all sm:text-sm backdrop-blur-md"
                        placeholder="Search activities, settings, or orders..."
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <kbd className="hidden sm:inline-block border border-gray-200 dark:border-gray-700 rounded px-2 py-0.5 text-xs text-gray-400">Ctrl K</kbd>
                    </div>
                </div>
            </div>

            {/* 🔹 Right Area: Actions & Profile */}
            <div className="flex items-center gap-3 sm:gap-4">

                {/* Language Selector (Placeholder) */}
                <button className="hidden sm:flex items-center p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                    <Globe size={20} />
                    <span className="ml-1 text-sm font-medium">EN</span>
                </button>

                {/* Theme Toggle */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleDarkMode}
                    className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition relative"
                >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </motion.button>

                {/* 🔔 Notifications Bell */}
                <div className="relative" ref={notifRef}>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition relative"
                    >
                        <Bell size={20} />
                        {unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                                {unreadCount > 9 ? '9+' : unreadCount}
                            </span>
                        )}
                    </motion.button>

                    <AnimatePresence>
                        {showNotifications && (
                            <NotificationDropdown onClose={() => setShowNotifications(false)} />
                        )}
                    </AnimatePresence>
                </div>

                {/* User Profile Menu */}
                <div className="relative hidden sm:block" ref={profileRef}>
                    <button
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                        className="flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 p-1 pr-2 rounded-full transition"
                    >
                        <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200 dark:border-gray-700">
                            {user?.photo ? (
                                <img src={`${import.meta.env.VITE_API_URL}/storage/${user.photo}`} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full bg-blue-500 flex items-center justify-center text-white text-sm font-bold">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                            )}
                        </div>
                        <ChevronDown size={16} className="text-gray-500" />
                    </button>

                    <AnimatePresence>
                        {showProfileMenu && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute right-0 mt-3 w-48 rounded-2xl shadow-xl bg-white dark:bg-gray-900 ring-1 ring-black ring-opacity-5 dark:ring-white dark:ring-opacity-10 py-1"
                            >
                                <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                                    <p className="text-sm text-gray-900 dark:text-white font-medium truncate">{user?.name}</p>
                                    <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                                </div>
                                <a href="/dashboard/profile" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">Your Profile</a>
                                <a href="/dashboard/settings" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Settings</a>
                                <div className="border-t border-gray-100 dark:border-gray-800 my-1"></div>
                                <button 
                                    onClick={logout}
                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-rose-400 hover:bg-red-50 dark:hover:bg-rose-950/30 transition-colors text-left"
                                >
                                    <LogOut size={14} /> Logout
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

            </div>
        </header>
    );
};

export default Topbar;
