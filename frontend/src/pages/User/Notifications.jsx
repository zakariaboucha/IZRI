import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../../components/dashboard/GlassCard';
import { Bell, CheckCircle, Info, CalendarClock, Calendar, ShoppingBag, Tag, Loader2 } from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';

const getNotificationStyles = (type) => {
    if (!type) return { icon: Bell, color: 'text-gray-500', bg: 'bg-gray-100 dark:bg-gray-900/30' };
    if (type.includes('order')) return { icon: ShoppingBag, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' };
    if (type === 'appointment_reminder') return { icon: CalendarClock, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30' };
    if (type.includes('appointment')) return { icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' };
    if (type === 'offer') return { icon: Tag, color: 'text-rose-500', bg: 'bg-rose-100 dark:bg-rose-900/30' };
    return { icon: Info, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' };
};

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(date);
};

export default function UserNotifications() {
    const [filter, setFilter] = useState('all');
    const navigate = useNavigate();
    const { notifications, loading, unreadCount, markAsRead, markAllAsRead } = useNotifications();

    const handleNotificationClick = async (n) => {
        if (!n.read_at) {
            await markAsRead(n.id);
        }
        
        let targetUrl = n.data?.url;
        
        // Handle order redirection specifically if URL is missing
        if (!targetUrl && (n.data?.title?.toLowerCase().includes("order") || n.data?.type?.toLowerCase().includes("order")) && (n.data?.order_id || n.data?.id)) {
            targetUrl = `/order/${n.data.order_id || n.data.id}`;
        }

        if (targetUrl) {
            navigate(targetUrl);
        }
    };

    const filteredNotifications = notifications.filter(n => filter === 'all' ? true : !n.read_at);

    if (loading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                    <Loader2 className="w-12 h-12 text-blue-600" />
                </motion.div>
                <p className="text-gray-500 font-medium animate-pulse">Loading notifications...</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">

            {/* 🔹 Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
                <div>
                    <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center gap-3">
                        <Bell className="text-blue-600" size={32} />
                        Notifications Center
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Stay updated with your orders, appointments, and account alerts.
                    </p>
                </div>

                <button
                    onClick={markAllAsRead}
                    disabled={unreadCount === 0}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <CheckCircle size={18} />
                    Mark all as read
                </button>
            </motion.div>

            {/* 🔹 Filters */}
            <GlassCard className="p-2 flex gap-2">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === 'all'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                >
                    All ({notifications.length})
                </button>
                <button
                    onClick={() => setFilter('unread')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === 'unread'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                >
                    Unread
                    {unreadCount > 0 && (
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${filter === 'unread' ? 'bg-white text-blue-600' : 'bg-red-500 text-white'}`}>
                            {unreadCount}
                        </span>
                    )}
                </button>
            </GlassCard>

            {/* 🔹 Notifications List */}
            <div className="space-y-3">
                <AnimatePresence>
                    {filteredNotifications.length > 0 ? (
                        filteredNotifications.map((notif, idx) => {
                            const { icon: Icon, color, bg } = getNotificationStyles(notif.data?.type);
                            const isRead = !!notif.read_at;

                            return (
                                <motion.div
                                    key={notif.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ delay: idx * 0.04 }}
                                    onClick={() => handleNotificationClick(notif)}
                                    className="cursor-pointer"
                                >
                                    <GlassCard className={`flex items-start gap-4 transition-all hover:shadow-lg dark:hover:bg-white/[0.05] ${isRead ? 'opacity-70' : 'ring-1 ring-blue-500/30 bg-blue-50/10 dark:bg-blue-900/10'}`}>

                                        {/* Icon */}
                                        <div className={`p-3 rounded-2xl ${bg} ${color} shrink-0`}>
                                            <Icon size={22} />
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start mb-1 gap-2">
                                                <h3 className={`font-bold ${isRead ? 'text-gray-700 dark:text-gray-300' : 'text-gray-900 dark:text-white'}`}>
                                                    {notif.data?.title || 'Notification'}
                                                </h3>
                                                <span className="text-xs font-medium text-gray-400 whitespace-nowrap shrink-0">
                                                    {formatDate(notif.created_at)}
                                                </span>
                                            </div>
                                            <p className={`text-sm ${isRead ? 'text-gray-500 dark:text-gray-400' : 'text-gray-700 dark:text-gray-200'}`}>
                                                {notif.data?.message}
                                            </p>
                                        </div>

                                        {/* Mark as read */}
                                        {!isRead && (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    markAsRead(notif.id);
                                                }}
                                                className="shrink-0 p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-full transition relative z-10"
                                                title="Mark as read"
                                            >
                                                <CheckCircle size={20} />
                                            </button>
                                        )}

                                    </GlassCard>
                                </motion.div>
                            );
                        })
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-16"
                        >
                            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                                <Bell size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">
                                {filter === 'unread' ? 'All caught up!' : 'No Notifications'}
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                                {filter === 'unread' ? 'You have no unread notifications.' : 'Nothing to show here yet.'}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

        </div>
    );
}
