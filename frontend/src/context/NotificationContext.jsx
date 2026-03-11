import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import { ShoppingBag, Calendar, Tag, CalendarClock, Bell, Info } from 'lucide-react';
import notificationService from '../services/notificationService';

const NotificationContext = createContext(null);

const POLL_INTERVAL = 20000; // 20 seconds

const getIcon = (type) => {
    if (!type) return Bell;
    if (type.includes('order')) return ShoppingBag;
    if (type === 'appointment_reminder') return CalendarClock;
    if (type.includes('appointment')) return Calendar;
    if (type === 'offer') return Tag;
    return Info;
};

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const lastIdRef = useRef(null); // track latest notification id to detect new ones

    const fetchNotifications = useCallback(async (isBackground = false) => {
        try {
            if (!isBackground) setLoading(true);
            const res = await notificationService.getNotifications();
            const fetched = res.data;

            setNotifications(fetched);

            // Detect new unread notifications
            if (lastIdRef.current !== null && fetched.length > 0) {
                const newest = fetched[0]; // API returns newest first
                if (newest.id !== lastIdRef.current && !newest.read_at) {
                    // New notification arrived!
                    const Icon = getIcon(newest.data?.type);
                    toast.custom((t) => (
                        <div
                            className={`${t.visible ? 'animate-enter' : 'animate-leave'} 
                                max-w-sm w-full bg-white dark:bg-gray-900 shadow-xl rounded-2xl 
                                pointer-events-auto flex ring-1 ring-blue-500/30 ring-offset-2`}
                        >
                            <div className="flex-1 p-4">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-500 shrink-0">
                                        <Icon size={18} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-900 dark:text-white">
                                            {newest.data?.title || 'New Notification'}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                                            {newest.data?.message}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex border-l border-gray-200 dark:border-gray-700">
                                <button
                                    onClick={() => toast.dismiss(t.id)}
                                    className="w-full border border-transparent rounded-none rounded-r-2xl 
                                        px-4 py-2 flex items-center justify-center text-xs font-medium text-blue-600 
                                        hover:bg-blue-50 dark:hover:bg-blue-900/20 transition"
                                >
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    ), { duration: 5000, position: 'top-right' });
                }
            }

            if (fetched.length > 0) {
                lastIdRef.current = fetched[0].id;
            }
        } catch (err) {
            // Silently fail for background polling
        } finally {
            if (!isBackground) setLoading(false);
        }
    }, []);

    // Initial fetch
    useEffect(() => {
        fetchNotifications(false);
    }, [fetchNotifications]);

    // Polling every 20s
    useEffect(() => {
        const interval = setInterval(() => {
            fetchNotifications(true);
        }, POLL_INTERVAL);
        return () => clearInterval(interval);
    }, [fetchNotifications]);

    const markAsRead = async (id) => {
        try {
            await notificationService.markAsRead(id);
            setNotifications(prev =>
                prev.map(n => n.id === id ? { ...n, read_at: new Date().toISOString() } : n)
            );
        } catch (err) {}
    };

    const markAllAsRead = async () => {
        try {
            await notificationService.markAllAsRead();
            setNotifications(prev => prev.map(n => ({ ...n, read_at: new Date().toISOString() })));
            toast.success("All notifications marked as read");
        } catch (err) {}
    };

    const unreadCount = notifications.filter(n => !n.read_at).length;

    return (
        <NotificationContext.Provider value={{
            notifications,
            loading,
            unreadCount,
            markAsRead,
            markAllAsRead,
            refresh: () => fetchNotifications(false),
        }}>
            {children}
        </NotificationContext.Provider>
    );
};

export const useNotifications = () => {
    const ctx = useContext(NotificationContext);
    if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
    return ctx;
};
