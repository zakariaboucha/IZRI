import { useEffect, useState } from "react";
import BackAxios from "../../api/axios";
import toast, { Toaster } from "react-hot-toast";
import OrderDetailsModal from "../../components/admin/OrderDetailsModal";
import LoadingOverlay from "../../components/common/LoadingOverlay";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <Toaster />
      
      {(loading || actionLoading) && <LoadingOverlay message={actionLoading ? "Updating status..." : "Loading..."} />}
       
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-1">Orders Management</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Manage and track all your orders in one place</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">{totalOrders}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Orders</div>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">{stats.total}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Orders</div>
            </div>
            <div className="text-3xl text-gray-300 dark:text-gray-600">📊</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-yellow-200 dark:border-yellow-800 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Pending</div>
            </div>
            <div className="text-3xl text-yellow-300 dark:text-yellow-600">⏳</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-blue-200 dark:border-blue-800 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-blue-600">{stats.processing}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Processing</div>
            </div>
            <div className="text-3xl text-blue-300 dark:text-blue-600">⚙️</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-purple-200 dark:border-purple-800 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-purple-600">{stats.shipped}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Shipped</div>
            </div>
            <div className="text-3xl text-purple-300 dark:text-purple-600">📦</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-green-200 dark:border-green-800 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-green-600">{stats.delivered}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Delivered</div>
            </div>
            <div className="text-3xl text-green-300 dark:text-green-600">✅</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-red-200 dark:border-red-800 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-red-600">{stats.canceled}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Canceled</div>
            </div>
            <div className="text-3xl text-red-300 dark:text-red-600">✕</div>
          </div>
        </div>
      </div>

      {/* Search + Filter + Bulk Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="🔍 Search by ID, customer, email..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 p-3 pl-10 rounded-lg w-80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all dark:bg-gray-700 dark:text-gray-100"
              />
              <div className="absolute left-3 top-3.5 text-gray-400 dark:text-gray-500">
                🔍
              </div>
            </div>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all dark:bg-gray-700 dark:text-gray-100"
            >
              <option value="">📊 All Status</option>
              <option value="pending">⏳ Pending</option>
              <option value="confirmed">✓ Confirmed</option>
              <option value="processing">⚡ Processing</option>
              <option value="shipped">📦 Shipped</option>
              <option value="delivered">🚚 Delivered</option>
              <option value="canceled">✕ Canceled</option>
            </select>
          </div>
          
          {/* Bulk Actions */}
          {selectedOrders.length > 0 && (
            <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 px-4 py-2 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                  {selectedOrders.length} selected
                </span>
              </div>
              <div className="flex gap-2">
                {getAvailableBulkActions().map((action, index) => (
                  <button
                    key={`${action.status}-${index}`}
                    onClick={() => bulkStatusChange(action.status)}
                    className={`${action.color} text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200`}
                  >
                    {action.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    console.log('Clearing selection, current:', selectedOrders.length);
                    setSelectedOrders([]);
                    console.log('After clear, should be 0');
                  }}
                  className="bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-500 hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Clear Selection
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">Loading...</div>
        ) : (
          <>
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                <tr>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">
                    <input
                      type="checkbox"
                      checked={selectedOrders.length === paginatedOrders.length && paginatedOrders.length > 0}
                      onChange={toggleAllOrders}
                      className="rounded"
                    />
                  </th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">ID</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Customer</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Email</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Total</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Status</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Quick Actions</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedOrders.map(order => (
                  <tr key={order.id} className="border-b border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id)}
                        onChange={() => toggleOrderSelection(order.id)}
                        className="rounded"
                      />
                    </td>
                    <td className="p-3 font-medium text-gray-900 dark:text-gray-100">#{order.id}</td>
                    <td className="p-3 text-gray-900 dark:text-gray-100">{order.user?.name || order.name}</td>
                    <td className="p-3 text-gray-600 dark:text-gray-400">{order.user?.email || order.email}</td>
                    <td className="p-3 font-medium text-gray-900 dark:text-gray-100">${order.total_price}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        {order.status === 'pending' && (
                          <>
                            <button
                              onClick={() => quickStatusChange(order.id, 'confirmed')}
                              className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 transition-colors"
                              title="Confirm Order"
                            >
                              ✓
                            </button>
                            <button
                              onClick={() => quickStatusChange(order.id, 'processing')}
                              className="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600 transition-colors"
                              title="Process Order"
                            >
                              ⚡
                            </button>
                          </>
                        )}
                        {order.status === 'confirmed' && (
                          <button
                            onClick={() => quickStatusChange(order.id, 'processing')}
                            className="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600 transition-colors"
                            title="Process Order"
                          >
                            ⚡
                          </button>
                        )}
                        {order.status === 'processing' && (
                          <button
                            onClick={() => quickStatusChange(order.id, 'shipped')}
                            className="bg-purple-500 text-white px-2 py-1 rounded text-xs hover:bg-purple-600 transition-colors"
                            title="Ship Order"
                          >
                            📦
                          </button>
                        )}
                        {order.status === 'shipped' && (
                          <button
                            onClick={() => quickStatusChange(order.id, 'delivered')}
                            className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600 transition-colors"
                            title="Deliver Order"
                          >
                            🚚
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="bg-gray-500 text-white px-2 py-1 rounded text-xs hover:bg-gray-600 transition-colors"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {paginatedOrders.length === 0 && (
              <div className="p-8 text-center text-gray-500">
                No orders found.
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