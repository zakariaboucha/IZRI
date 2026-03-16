import { useEffect, useState, useRef } from "react";
import BackAxios from "../../api/axios";
import { useNavigate } from "react-router-dom";
import { 
  FiBell, FiCheckCircle, FiTrash2, FiClock, FiFilter, 
  FiUser, FiShoppingCart, FiAlertTriangle, FiActivity, FiArrowRight, FiCalendar
} from "react-icons/fi";
import gsap from "gsap";
import toast from "react-hot-toast";

export default function AdminNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();
  const listRef = useRef(null);
  const headerRef = useRef(null);
  const statsRef = useRef(null);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await BackAxios.get("/api/notifications");
      setNotifications(res.data.data || res.data || []);
    } catch (error) {
      console.error("Fetch notifications error:", error);
      toast.error("Failed to load notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // GSAP Animations
  useEffect(() => {
    if (!loading && notifications.length > 0) {
      const ctx = gsap.context(() => {
        // Header entrance
        gsap.from(headerRef.current, {
          opacity: 0,
          y: -20,
          duration: 0.6,
          ease: "power3.out"
        });

        // Stats cards entrance
        gsap.from(".stat-card", {
          opacity: 0,
          scale: 0.9,
          y: 20,
          stagger: 0.1,
          duration: 0.5,
          ease: "back.out(1.4)"
        });

        // Notifications list items staggered entrance
        gsap.from(".notification-item", {
          opacity: 0,
          x: -20,
          stagger: 0.05,
          duration: 0.5,
          ease: "power2.out",
          delay: 0.2
        });
      });
      return () => ctx.revert();
    }
  }, [loading, filter]);

  const filtered = notifications.filter(n => {
    if (filter === "read") return n.read_at;
    if (filter === "unread") return !n.read_at;
    return true;
  });

  const markAllRead = async () => {
    try {
      await BackAxios.post("/api/notifications/read-all");
      toast.success("All notifications marked as read");
      fetchNotifications();
    } catch (error) {
      toast.error("Failed to mark all as read");
    }
  };

  const deleteNotification = async (id, e) => {
    e.stopPropagation();
    try {
      await BackAxios.delete(`/api/notifications/${id}`);
      setNotifications(prev => prev.filter(n => n.id !== id));
      toast.success("Notification deleted");
    } catch (error) {
      toast.error("Failed to delete notification");
    }
  };

  const openNotification = async (n) => {
    try {
      if (!n.read_at) {
        await BackAxios.post(`/api/notifications/read/${n.id}`);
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

  const getIcon = (title) => {
    const t = title.toLowerCase();
    if (t.includes("user")) return <FiUser className="text-blue-500" />;
    if (t.includes("test")) return <FiActivity className="text-indigo-500" />;
    if (t.includes("appointment")) return <FiCalendar className="text-amber-500" />;
    if (t.includes("order")) return <FiShoppingCart className="text-green-500" />;
    if (t.includes("stock")) return <FiAlertTriangle className="text-rose-500" />;
    return <FiBell className="text-gray-500" />;
  };

  const getRelativeTime = (dateString) => {
    const now = new Date();
    const then = new Date(dateString);
    const diffInSeconds = Math.floor((now - then) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return then.toLocaleDateString();
  };

  const stats = {
    total: notifications.length,
    unread: notifications.filter(n => !n.read_at).length,
    read: notifications.filter(n => n.read_at).length
  };

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div ref={headerRef} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-1 flex items-center gap-3">
            Notifications
            {stats.unread > 0 && (
              <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full animate-pulse shadow-lg shadow-blue-500/30">
                {stats.unread} New
              </span>
            )}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            Stay updated with the latest activities and alerts.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {stats.unread > 0 && (
            <button
              onClick={markAllRead}
              className="px-5 py-2.5 bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-200 rounded-2xl text-sm font-semibold hover:bg-gray-50 dark:hover:bg-[#2D3139] transition-all flex items-center gap-2 shadow-sm active:scale-95"
            >
              <FiCheckCircle size={16} /> Mark all Read
            </button>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Alerts', value: stats.total, color: 'text-gray-900 dark:text-white', icon: <FiBell className="text-gray-400" />, bg: 'bg-white dark:bg-[#1C1F26]' },
          { label: 'Unread', value: stats.unread, color: 'text-blue-600 dark:text-blue-400', icon: <FiClock className="text-blue-400/50" />, bg: 'bg-blue-50/50 dark:bg-blue-500/5' },
          { label: 'Archived', value: stats.read, color: 'text-gray-500 dark:text-gray-400', icon: <FiCheckCircle className="text-gray-400/50" />, bg: 'bg-white dark:bg-[#1C1F26]' }
        ].map((stat, idx) => (
          <div key={idx} className={`stat-card relative overflow-hidden group p-6 rounded-[28px] border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-md ${stat.bg}`}>
             <div className="flex justify-between items-start">
               <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">{stat.label}</p>
                  <h3 className={`text-4xl font-black ${stat.color}`}>{stat.value}</h3>
               </div>
               <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
                 {stat.icon}
               </div>
             </div>
             {/* Abstract background element */}
             <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-current opacity-[0.03] rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="bg-white dark:bg-[#1C1F26] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
        {/* Filter Bar */}
        <div className="px-8 py-5 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center bg-gray-50/50 dark:bg-gray-800/30 gap-4">
          <div className="flex p-1 bg-gray-200/50 dark:bg-gray-900/50 rounded-2xl w-full sm:w-auto">
            {['all', 'unread', 'read'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 sm:flex-none px-6 py-2 rounded-xl text-xs font-bold transition-all capitalize ${
                  filter === f 
                    ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <FiFilter size={14} /> Showing {filtered.length} of {notifications.length}
          </div>
        </div>

        {/* Notifications List */}
        <div ref={listRef} className="flex-1 overflow-y-auto custom-scrollbar p-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-[400px]">
              <div className="w-12 h-12 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] animate-pulse">Syncing notifications...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[400px] text-center px-6">
              <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-[32px] flex items-center justify-center mb-6 text-gray-300">
                <FiBell size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Clean Slate!</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
                You have no {filter === 'all' ? '' : filter} notifications at the moment.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((n) => (
                <div
                  key={n.id}
                  onClick={() => openNotification(n)}
                  className={`notification-item group relative p-6 rounded-[28px] border transition-all cursor-pointer ${
                    !n.read_at 
                      ? 'bg-blue-50/10 dark:bg-blue-500/5 border-blue-100 dark:border-blue-900/20 hover:bg-blue-50/20' 
                      : 'bg-white dark:bg-[#1C1F26] border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-[#2D3139]/50'
                  }`}
                >
                  <div className="flex gap-4 sm:gap-6 relative">
                    {/* Status Dot */}
                    {!n.read_at && (
                      <div className="absolute -left-2 top-2 w-2 h-2 bg-blue-600 rounded-full shadow-[0_0_12px_rgba(37,99,235,0.8)] z-10"></div>
                    )}

                    {/* Icon */}
                    <div className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300 shadow-sm
                      ${(n.data?.title?.toLowerCase().includes("order") || n.data?.type?.toLowerCase().includes("order")) ? "bg-green-100 dark:bg-green-500/10" : 
                        n.data?.title?.toLowerCase().includes("stock") ? "bg-rose-100 dark:bg-rose-500/10" : 
                        n.data?.title?.toLowerCase().includes("test") ? "bg-indigo-100 dark:bg-indigo-500/10" : 
                        n.data?.title?.toLowerCase().includes("appointment") ? "bg-amber-100 dark:bg-amber-500/10" :
                        "bg-blue-100 dark:bg-blue-500/10"}
                    `}>
                      {getIcon(n.data?.title || '')}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 pr-8">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                        <h4 className={`text-sm font-bold truncate ${!n.read_at ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                          {n.data?.title || 'System Notification'}
                        </h4>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter whitespace-nowrap">
                          {getRelativeTime(n.created_at)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
                        {n.data?.message || 'New activity in the dashboard requires your attention.'}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                      <button
                        onClick={(e) => deleteNotification(n.id, e)}
                        className="p-3 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-2xl transition-colors"
                        title="Delete"
                      >
                        <FiTrash2 size={18} />
                      </button>
                      <div className="p-3 text-blue-600 dark:text-blue-400">
                        <FiArrowRight size={20} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-8 py-4 border-t border-gray-100 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-800/20">
           <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest text-center">
             End of activity log
           </p>
        </div>
      </div>
    </div>
  );
}
