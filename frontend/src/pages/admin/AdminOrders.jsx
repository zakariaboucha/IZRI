import { useEffect, useState, useRef } from "react";
import BackAxios from "../../api/axios";
import toast from "react-hot-toast";
import OrderDetailsModal from "../../components/admin/OrderDetailsModal";
import LoadingOverlay from "../../components/common/LoadingOverlay";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";

export default function AdminOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const tbodyRef = useRef(null);
  const statsRef = useRef(null);
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    canceled: 0,
    revenue: 0
  });
  const ordersPerPage = 10;

  // Quick status change function
  const quickStatusChange = async (orderId, newStatus) => {
    setActionLoading(true);
    try {
      const response = await BackAxios.patch(`api/admin/orders/${orderId}/status`, { status: newStatus });
      console.log('Status update response:', response.data);
      toast.success(`Order ${orderId} updated to ${newStatus}!`);
      fetchOrders();
    } catch (error) {
      console.error('Status update error:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Failed to update status");
    } finally {
      setActionLoading(false);
    }
  };

  // Bulk status change
  const bulkStatusChange = async (newStatus) => {
    if (selectedOrders.length === 0) {
      toast.error("No orders selected");
      return;
    }
    
    setActionLoading(true);
    try {
      const promises = selectedOrders.map(orderId => 
        BackAxios.patch(`/api/admin/orders/${orderId}/status`, { status: newStatus })
      );
      await Promise.all(promises);
      toast.success(`${selectedOrders.length} orders updated to ${newStatus}!`);
      setSelectedOrders([]);
      fetchOrders();
    } catch {
      toast.error("Failed to update orders");
    } finally {
      setActionLoading(false);
    }
  };

  // Toggle order selection
  const toggleOrderSelection = (orderId) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  // Get available bulk actions based on selected orders
  const getAvailableBulkActions = () => {
    if (selectedOrders.length === 0) return [];
    
    const selectedOrdersData = orders.filter(o => selectedOrders.includes(o.id));
    const statuses = [...new Set(selectedOrdersData.map(o => o.status))];
    
    const actions = [];
    
    // Always available actions
    actions.push({ status: 'pending', label: '↺ Reset to Pending', color: 'bg-gray-600 hover:bg-gray-700', icon: '↺' });
    actions.push({ status: 'canceled', label: '✕ Cancel All', color: 'bg-red-600 hover:bg-red-700', icon: '✕' });
    
    // Conditional actions based on current statuses
    if (statuses.includes('pending')) {
      actions.push({ status: 'confirmed', label: '✓ Confirm Pending', color: 'bg-blue-600 hover:bg-blue-700', icon: '✓' });
      actions.push({ status: 'processing', label: '⚡ Process Pending', color: 'bg-yellow-600 hover:bg-yellow-700', icon: '⚡' });
    }
    
    if (statuses.includes('confirmed')) {
      actions.push({ status: 'processing', label: '⚡ Process Confirmed', color: 'bg-yellow-600 hover:bg-yellow-700', icon: '⚡' });
    }
    
    if (statuses.includes('processing')) {
      actions.push({ status: 'shipped', label: '📦 Ship Processing', color: 'bg-purple-600 hover:bg-purple-700', icon: '📦' });
    }
    
    if (statuses.includes('shipped')) {
      actions.push({ status: 'delivered', label: '🚚 Deliver Shipped', color: 'bg-green-600 hover:bg-green-700', icon: '🚚' });
    }
    
    // If all orders are the same status, show progression options
    if (statuses.length === 1) {
      const currentStatus = statuses[0];
      switch (currentStatus) {
        case 'pending':
          actions.push({ status: 'confirmed', label: '✓ Confirm All', color: 'bg-blue-600 hover:bg-blue-700', icon: '✓' });
          actions.push({ status: 'processing', label: '⚡ Process All', color: 'bg-yellow-600 hover:bg-yellow-700', icon: '⚡' });
          break;
        case 'confirmed':
          actions.push({ status: 'processing', label: '⚡ Process All', color: 'bg-yellow-600 hover:bg-yellow-700', icon: '⚡' });
          actions.push({ status: 'shipped', label: '📦 Ship All', color: 'bg-purple-600 hover:bg-purple-700', icon: '📦' });
          break;
        case 'processing':
          actions.push({ status: 'shipped', label: '📦 Ship All', color: 'bg-purple-600 hover:bg-purple-700', icon: '📦' });
          actions.push({ status: 'delivered', label: '🚚 Deliver All', color: 'bg-green-600 hover:bg-green-700', icon: '🚚' });
          break;
        case 'shipped':
          actions.push({ status: 'delivered', label: '🚚 Deliver All', color: 'bg-green-600 hover:bg-green-700', icon: '🚚' });
          break;
      }
    }
    
    return actions;
  };
  const toggleAllOrders = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(filteredOrders.map(order => order.id));
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await BackAxios.get("/api/admin/orders");
      console.log('API Response:', res.data);
      const ordersData = res.data.orders;
      console.log('Orders data:', ordersData);
      setOrders(ordersData);
      setTotalOrders(ordersData.length);
      
      // Calculate stats
      const newStats = {
        total: ordersData.length,
        pending: ordersData.filter(o => o.status === 'pending').length,
        processing: ordersData.filter(o => o.status === 'processing').length,
        shipped: ordersData.filter(o => o.status === 'shipped').length,
        delivered: ordersData.filter(o => o.status === 'delivered').length,
        canceled: ordersData.filter(o => o.status === 'canceled').length,
        revenue: ordersData.filter(o => o.status !== 'canceled').reduce((sum, o) => sum + parseFloat(o.total_price || 0), 0)
      };
      console.log('Stats:', newStats);
      setStats(newStats);
    } catch (err) {
      console.error('Fetch error:', err);
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // GSAP Animations
  useEffect(() => {
    if (!loading && paginatedOrders.length > 0 && tbodyRef.current) {
      // Table rows animation
      gsap.fromTo(tbodyRef.current.children,
        { opacity: 0, x: -15 },
        { 
          opacity: 1, 
          x: 0, 
          stagger: 0.05, 
          duration: 0.4, 
          ease: "back.out(1.2)",
          clearProps: "all"
        }
      );
    }
    
    if (!loading && statsRef.current) {
      // Stats cards animation
      gsap.fromTo(statsRef.current.children,
        { opacity: 0, y: 20, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          stagger: 0.1, 
          duration: 0.6, 
          ease: "power3.out",
          clearProps: "all"
        }
      );
    }
  }, [loading, currentPage, statusFilter, searchTerm]);

  const filteredOrders = orders.filter(o => {
    const matchesStatus = statusFilter ? o.status === statusFilter : true;
    const matchesSearch =
      o.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.id.toString().includes(searchTerm);
    
    
    
    return matchesStatus && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
  const startIndex = (currentPage - 1) * ordersPerPage;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + ordersPerPage);

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      canceled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="relative">
      
      {actionLoading && (
        <LoadingOverlay message="Updating order..." />
      )}
      {/* Syncing loader removed to show consistent full table loading */}
       
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">Orders</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage and track all your orders in one place.</p>
        </div>
        <div className="text-right bg-white dark:bg-[#1C1F26] px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 shadow-sm">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-500">{totalOrders}</div>
          <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Orders</div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {[
          { label: 'Total', value: stats.total, icon: '📊', color: 'text-gray-900 dark:text-gray-100', border: 'border-gray-200 dark:border-gray-800' },
          { label: 'Pending', value: stats.pending, icon: '⏳', color: 'text-yellow-600 dark:text-yellow-500', border: 'border-yellow-200 dark:border-yellow-900/50' },
          { label: 'Processing', value: stats.processing, icon: '⚙️', color: 'text-blue-600 dark:text-blue-500', border: 'border-blue-200 dark:border-blue-900/50' },
          { label: 'Shipped', value: stats.shipped, icon: '📦', color: 'text-purple-600 dark:text-purple-500', border: 'border-purple-200 dark:border-purple-900/50' },
          { label: 'Delivered', value: stats.delivered, icon: '✅', color: 'text-green-600 dark:text-green-500', border: 'border-green-200 dark:border-green-900/50' },
          { label: 'Canceled', value: stats.canceled, icon: '✕', color: 'text-red-600 dark:text-red-500', border: 'border-red-200 dark:border-red-900/50' },
        ].map((stat, idx) => (
          <div key={idx} className={`bg-white dark:bg-[#1C1F26] rounded-xl shadow-sm border ${stat.border} p-5 flex flex-col justify-between transition-all hover:shadow-md hover:border-blue-300 dark:hover:border-blue-800`}>
            <div className="flex justify-between items-start mb-2">
              <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.label}</div>
              <div className="text-lg opacity-80">{stat.icon}</div>
            </div>
            <div className={`text-2xl font-bold tracking-tight ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Search + Filter + Bulk Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search ID, customer, email..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
            />
          </div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="block w-full sm:w-48 pl-3 pr-10 py-2 text-base border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 transition-colors"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="canceled">Canceled</option>
          </select>
        </div>
          
        {/* Bulk Actions */}
        {selectedOrders.length > 0 && (
          <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-lg border border-blue-100 dark:border-blue-800">
            <div className="flex items-center gap-2 mr-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                {selectedOrders.length} selected
              </span>
            </div>
            <div className="flex gap-1.5">
              {getAvailableBulkActions().map((action, index) => (
                <button
                  key={`${action.status}-${index}`}
                  onClick={() => bulkStatusChange(action.status)}
                  className={`${action.color} bg-white dark:bg-[#1C1F26] border text-xs px-2.5 py-1 rounded shadow-sm hover:shadow dark:text-gray-200 transition-all duration-200 flex items-center gap-1.5 font-medium`}
                >
                  <span className="opacity-70">{action.icon}</span>
                  {action.label.replace(/^[^\s]+\s/, '')}
                </button>
              ))}
              <button
                onClick={() => setSelectedOrders([])}
                className="bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 px-2.5 py-1 rounded shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-medium transition-all duration-200 flex items-center"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-20 text-center flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Loading orders list...</div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-full divide-y divide-gray-200 dark:divide-gray-800/60">
              <thead className="bg-gray-50/50 dark:bg-gray-800/30">
                <tr>
                  <th scope="col" className="px-6 py-4 relative w-12">
                    <input
                      type="checkbox"
                      checked={selectedOrders.length === paginatedOrders.length && paginatedOrders.length > 0}
                      onChange={toggleAllOrders}
                      className="absolute left-6 top-1/2 -mt-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:border-gray-700 dark:bg-gray-800 dark:checked:bg-blue-500"
                    />
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Order</th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Customer</th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total</th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody ref={tbodyRef} className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]">
                {paginatedOrders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors">
                    <td className="px-6 py-4 relative">
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id)}
                        onChange={() => toggleOrderSelection(order.id)}
                        className="absolute left-6 top-1/2 -mt-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:border-gray-700 dark:bg-gray-800 dark:checked:bg-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                      <span className="text-gray-500 dark:text-gray-400 mr-1">#</span>{order.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{order.user?.name || order.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{order.user?.email || order.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {parseFloat(order.total_price).toFixed(2)} MAD
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(order.status).replace('text-', 'text-').replace('bg-', 'bg-opacity-20 bg-').replace('bg-', 'border-').replace(/-\d{3}/, '-200')}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        {order.status === 'pending' && (
                          <>
                            <button onClick={() => quickStatusChange(order.id, 'confirmed')} className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 rounded transition-colors" title="Confirm Order">✓</button>
                            <button onClick={() => quickStatusChange(order.id, 'processing')} className="p-1.5 text-yellow-600 bg-yellow-50 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:hover:bg-yellow-900/40 rounded transition-colors" title="Process Order">⚡</button>
                          </>
                        )}
                        {order.status === 'confirmed' && (
                          <button onClick={() => quickStatusChange(order.id, 'processing')} className="p-1.5 text-yellow-600 bg-yellow-50 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:hover:bg-yellow-900/40 rounded transition-colors" title="Process Order">⚡</button>
                        )}
                        {order.status === 'processing' && (
                          <button onClick={() => quickStatusChange(order.id, 'shipped')} className="p-1.5 text-purple-600 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/40 rounded transition-colors" title="Ship Order">📦</button>
                        )}
                        {order.status === 'shipped' && (
                          <button onClick={() => quickStatusChange(order.id, 'delivered')} className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/40 rounded transition-colors" title="Deliver Order">🚚</button>
                        )}
                        <div className="w-px h-5 bg-gray-200 dark:bg-gray-700 mx-1 my-auto"></div>
                        <button
                          onClick={() => navigate(`/order/${order.id}`)}
                          className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1C1F26] text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          View
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {paginatedOrders.length === 0 && (
            <div className="px-6 py-12 text-center">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">📦</div>
              <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">No orders found</h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </>
      )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            ← Previous
          </button>
          
          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === page 
                    ? 'bg-blue-600 text-white shadow-lg transform scale-110' 
                    : 'bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 hover:shadow-md hover:scale-105'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            Next →
          </button>
        </div>
      )}

      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          closeModal={() => setSelectedOrder(null)}
          refresh={fetchOrders}
        />
      )}
    </div>
  );
}