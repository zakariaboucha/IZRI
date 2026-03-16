import {  useEffect, useState, useRef } from "react";
import { FiBell, FiSun, FiMoon, FiLogOut, FiShoppingCart, FiAlertTriangle, FiActivity, FiCalendar } from "react-icons/fi";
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
      
      let targetUrl = n.data?.url || '/admin';
      
      // Handle appointment redirection specifically
      if (n.data?.title?.toLowerCase().includes("appointment")) {
        targetUrl = '/admin/appointments';
      }

      // Handle order redirection specifically
      if ((n.data?.title?.toLowerCase().includes("order") || n.data?.type?.toLowerCase().includes("order")) && (n.data?.order_id || n.data?.id)) {
        targetUrl = `/order/${n.data.order_id || n.data.id}`;
      }
      
      navigate(targetUrl);
    } catch (err) {
      console.error("Error opening notification:", err);
      navigate('/admin');
    }
  };

  return (
    <header className="sticky top-0 z-30 flex justify-between items-center px-8 py-4 w-full bg-white/80 dark:bg-[#1C1F26]/80 backdrop-blur-md border-b border-gray-200/60 dark:border-gray-800/60">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white capitalize">
          {location.pathname.split('/').pop() || 'Dashboard'}
        </h2>
      </div>

      <div className="flex items-center space-x-2">
        {/* Notifications */}
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setOpen(!open)}
            className="flex items-center justify-center w-10 h-10 rounded-xl text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2D3139] hover:text-gray-900 dark:hover:text-gray-100 transition-all active:scale-95 relative ring-1 ring-gray-200/50 dark:ring-gray-800/50 shadow-sm"
          >
            <FiBell size={18} />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 ring-2 ring-white dark:ring-[#1C1F26] bg-blue-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center shadow-lg shadow-blue-500/40">
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </button>
          
          {/* Notifications Dropdown */}
          {open && (
            <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl z-50 overflow-hidden text-sm origin-top-right ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-200">
              <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/30">
                <h3 className="font-bold text-gray-900 dark:text-white">Notifications</h3>
                {unread > 0 && <span className="text-[10px] px-2 py-0.5 bg-blue-600 text-white rounded-full font-bold uppercase tracking-wider shadow-sm">{unread} new</span>}
              </div>
              
              <div className="max-h-[380px] overflow-y-auto custom-scrollbar">
                {notifications.length === 0 ? (
                  <div className="p-10 text-center text-gray-500 flex flex-col items-center">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-3">
                      <FiBell className="text-xl text-gray-300 dark:text-gray-600" />
                    </div>
                    <p className="font-medium text-gray-400">All caught up!</p>
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => openNotification(n)}
                      className={`p-4 border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-[#2D3139]/50 cursor-pointer transition-colors relative ${!n.read_at ? 'bg-blue-50/10 dark:bg-blue-500/5' : ''}`}
                    >
                      <div className="flex gap-4 relative">
                        <div className={`mt-0.5 flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center shadow-sm
                          ${(n.data?.title?.toLowerCase().includes("order") || n.data?.type?.toLowerCase().includes("order")) ? "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400" : 
                            n.data?.title?.includes("Stock") ? "bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400" : 
                            n.data?.title?.includes("Test") ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400" : 
                            n.data?.title?.toLowerCase().includes("appointment") ? "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400" :
                            "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400"}
                        `}>
                           {(n.data?.title?.toLowerCase().includes("order") || n.data?.type?.toLowerCase().includes("order")) ? <FiShoppingCart size={16} /> : 
                            n.data?.title?.includes("Stock") ? <FiAlertTriangle size={16} /> : 
                            n.data?.title?.includes("Test") ? <FiActivity size={16} /> : 
                            n.data?.title?.toLowerCase().includes("appointment") ? <FiCalendar size={16} /> :
                            <FiBell size={16} />}
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm tracking-tight leading-tight mb-1 ${!n.read_at ? 'font-bold text-gray-900 dark:text-white' : 'font-semibold text-gray-600 dark:text-gray-400'}`}>
                            {n.data?.title || 'Notification'}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500 line-clamp-2 leading-relaxed">
                            {n.data?.message || ''}
                          </p>
                          <p className="text-[10px] text-gray-400 dark:text-gray-600 mt-2 font-bold uppercase tracking-wider">
                            {new Date(n.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                        {!n.read_at && (
                          <div className="absolute -left-1 top-4 w-1.5 h-1.5 bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.8)]"></div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              {notifications.length > 0 && (
                <div className="p-3 bg-gray-50/80 dark:bg-[#1C1F26] border-t border-gray-100 dark:border-gray-800 text-center">
                  <button
                    onClick={() => {
                      navigate('/admin/notifications');
                      setOpen(false);
                    }}
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors uppercase tracking-widest"
                  >
                    View All
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="w-px h-6 bg-gray-200 dark:bg-gray-800 mx-1"></div>

        {/* Theme Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="flex items-center justify-center w-10 h-10 rounded-xl text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2D3139] hover:text-gray-900 dark:hover:text-gray-100 transition-all active:scale-95 ring-1 ring-gray-200/50 dark:ring-gray-800/50 shadow-sm"
        >
          {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        {/* User Profile / Logout */}
        <div className="flex items-center gap-2 pl-2">
          <div className="hidden sm:flex flex-col items-end pr-2">
            <p className="text-xs font-bold text-gray-900 dark:text-white leading-none capitalize">{user?.name || 'Admin'}</p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-none mt-1">Administrator</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center justify-center w-10 h-10 rounded-xl text-gray-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400 transition-all active:scale-95 ring-1 ring-gray-200/50 dark:ring-gray-800/50 shadow-sm"
            title="Logout"
          >
            <FiLogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}