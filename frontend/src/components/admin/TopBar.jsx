import {  useEffect, useState, useRef } from "react";
import { FiBell, FiSun, FiMoon, FiLogOut } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import BackAxios from "../../api/axios.js";
import { useAuth } from "../../context/userContext.jsx";

export default function AdminTopbar({ dark, setDark }) {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const dropdownRef = useRef(null);
  const previousIdsRef = useRef([]);

  // Play notification sound
  const playNotificationSound = () => {
    const audio = new Audio('/notification.mp3');
    audio.volume = 0.5; // Set volume to 50%
    audio.play().catch(e => console.log('Audio play failed:', e));
  };

  

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await BackAxios.get("/api/notifications");
        const newNotifications = res.data || [];
        
        // Play sound if new notifications arrived
        if (previousIdsRef.current.length > 0) {
          const currentIds = newNotifications.map(n => n.id);
          const hasNewNotifications = currentIds.some(id => !previousIdsRef.current.includes(id));
          
          if (hasNewNotifications) {
            playNotificationSound();
          }
        }
        
        setNotifications(newNotifications);
        previousIdsRef.current = newNotifications.map(n => n.id);
      } catch (error) {
        console.error(error);
        setNotifications([]);
      }
    };

    if (user?.id) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 5000);
      return () => clearInterval(interval);
    }
  }, [user?.id]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unread = notifications.filter(n => !n.read_at).length;

  const openNotification = async (n) => {
    setOpen(false);
    try {
      if (!n.read_at) {
        await BackAxios.post(`/api/notifications/read/${n.id}`);
        // Update local state to show it's read
        setNotifications(prev => 
          prev.map(notif => notif.id === n.id ? { ...notif, read_at: new Date().toISOString() } : notif)
        );
      }
      
      const targetUrl = n.data?.url || '/admin';
      navigate(targetUrl);
    } catch (err) {
      console.error("Error opening notification:", err);
      navigate('/admin');
    }
  };

  return (
    <div className="flex justify-between items-center bg-white/20 dark:bg-gray-800/40 backdrop-blur-xl p-4 rounded-xl shadow mb-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h2>

      <div className="flex items-center space-x-4">
      

      {/* Notifications */}
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setOpen(!open)}
            className="relative text-gray-700 dark:text-gray-200 text-2xl p-2 rounded-full hover:bg-gray-200/30 dark:hover:bg-gray-700/30 transition"
          >
            <FiBell />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>
          
          {/* Notifications Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
              </div>
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                  No notifications
                </div>
              ) : (
                notifications.slice(0, 5).map((n) => (
                  <div
                    key={n.id}
                    onClick={() => openNotification(n)}
                    className="p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                  >
                    <div className="flex items-start">
                      <span className="mr-2 text-lg">
                        {n.data?.title?.includes("Order") ? "🛒" : 
                         n.data?.title?.includes("Stock") ? "⚠️" : 
                         n.data?.title?.includes("Test") ? "🔬" : "🔔"}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {n.data?.title || 'Notification'}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {n.data?.message || ''}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {new Date(n.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      {!n.read_at && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      )}
                    </div>
                  </div>
                ))
              )}
              {notifications.length > 0 && (
                <div className="p-2 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => {
                      navigate('/notifications');
                      setOpen(false);
                    }}
                    className="w-full text-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    View all notifications
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Dark / Light Mode Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="text-gray-700 dark:text-gray-200 text-2xl p-2 rounded-full hover:bg-gray-200/30 dark:hover:bg-gray-700/30 transition"
        >
          {dark ? <FiSun /> : <FiMoon />}
        </button>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="group relative flex items-center justify-center w-10 h-10 bg-gray-100 dark:bg-gray-700 hover:bg-red-100 dark:hover:bg-red-900 rounded-full transition-all duration-300 overflow-hidden"
          title="Logout"
        >
          <FiLogOut className="text-gray-600 dark:text-gray-300 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors duration-300" />
          <span className="absolute inset-0 bg-red-600 transform scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full flex items-center justify-center">
            <FiLogOut className="text-white" />
          </span>
        </button>
      </div>
    </div>
  );
}