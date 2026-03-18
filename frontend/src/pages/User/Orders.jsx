import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Package,
    Calendar,
    DollarSign,
    CreditCard,
    Eye,
    Search,
    Filter,
    ChevronDown,
    ChevronUp,
    Download,
    RefreshCw,
    X,
    Check,
    Clock,
    Truck,
    MapPin,
    FileText,
    ArrowLeft,
    Loader2,
    ShoppingCart,
    AlertCircle,
    TrendingUp
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import orderService from '../../services/orderService';
import { toast } from 'react-toastify';

// Status badge component
const StatusBadge = ({ status }) => {
    const statusConfig = {
        pending: { color: 'amber', icon: Clock, text: 'Pending' },
        shipped: { color: 'blue', icon: Truck, text: 'Shipped' },
        delivered: { color: 'emerald', icon: Check, text: 'Delivered' },
        canceled: { color: 'rose', icon: X, text: 'Canceled' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    const colorClasses = {
        amber: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
        blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
        emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
        rose: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
    };

    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${colorClasses[config.color]}`}>
            <Icon size={14} />
            {config.text}
        </span>
    );
};

const UserOrders = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [dateFilter, setDateFilter] = useState('all');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showFilters, setShowFilters] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [isSticky, setIsSticky] = useState(false);

    const ordersPerPage = 5;

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await orderService.getUserOrders();
            setOrders(response.data.orders);
        } catch (error) {
            console.error('Error fetching orders:', error);
            toast.error('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    // Handle scroll for sticky filters
    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Filter orders
    const filteredOrders = orders.filter(order => {
        const orderId = order.id.toString();
        const matchesSearch =
            orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.order_items?.some(item => item.product?.name.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;

        const orderDate = new Date(order.created_at);
        const now = new Date();
        const matchesDate =
            dateFilter === 'all' ||
            (dateFilter === 'last30' && orderDate >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)) ||
            (dateFilter === 'last90' && orderDate >= new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000)) ||
            (dateFilter === 'lastyear' && orderDate >= new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000));

        return matchesSearch && matchesStatus && matchesDate;
    });

    // Pagination
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    const paginatedOrders = filteredOrders.slice(
        (currentPage - 1) * ordersPerPage,
        currentPage * ordersPerPage
    );

    // Reorder functionality
    const handleReorder = (order) => {
        toast.success(`Items from order #${order.id} added to cart!`);
        // NOTE: Implementation depends on cart context availability here
    };

    // Export invoice
    const handleExportInvoice = (order) => {
        toast.info(`Generating invoice for order #${order.id}...`);
    };

    // Skeleton loader
    const OrdersSkeleton = () => (
        <div className="space-y-4">
            {[...Array(3)].map((_, index) => (
                <div key={index} className="bg-white/50 dark:bg-gray-800/50 backdrop-blur rounded-2xl p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex-1 space-y-3">
                            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
                            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/6"></div>
                            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-32"></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
                <div>
                    <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                        My Orders
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Track and manage your recent purchases.
                    </p>
                </div>

                <button
                    onClick={fetchOrders}
                    className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                    <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                </button>
            </motion.div>

            {/* Search and Filters */}
            <div className={`bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 rounded-3xl p-4 transition-all shadow-sm ${isSticky ? 'sticky top-0 z-40' : ''
                }`}>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search orders..."
                            className="w-full pl-10 pr-4 py-2 bg-transparent border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    >
                        <Filter size={18} />
                        Filters
                        {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 overflow-hidden"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Status</label>
                                    <select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="all">All Status</option>
                                        <option value="pending">Pending</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="canceled">Canceled</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Timeframe</label>
                                    <select
                                        value={dateFilter}
                                        onChange={(e) => setDateFilter(e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="all">Keep All</option>
                                        <option value="last30">Last 30 Days</option>
                                        <option value="last90">Last 30 Days</option>
                                        <option value="lastyear">Past Year</option>
                                    </select>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Orders List */}
            {loading ? (
                <OrdersSkeleton />
            ) : filteredOrders.length === 0 ? (
                <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur border border-dashed border-gray-300 dark:border-gray-700 rounded-3xl p-12 text-center">
                    <Package className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">No orders found</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-6">You haven't placed any orders yet or no match for your search.</p>
                    <button
                        onClick={() => navigate('/shop')}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition flex items-center gap-2 mx-auto shadow-lg shadow-blue-500/20"
                    >
                        <ShoppingCart size={20} />
                        Start Shopping
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {paginatedOrders.map((order, idx) => (
                        <motion.div
                            key={order.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group bg-white dark:bg-gray-800/80 backdrop-blur rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-blue-500/30 hover:shadow-xl transition-all"
                        >
                            <div className="p-6">
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                                    {/* Info */}
                                    <div className="space-y-4">
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg border border-blue-100 dark:border-blue-900/30">
                                                #{order.id}
                                            </span>
                                            <StatusBadge status={order.status} />
                                            <span className="text-xs text-gray-400">
                                                {new Date(order.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                            </span>
                                        </div>

                                        <div>
                                            <h3 className="text-xl font-black text-gray-900 dark:text-gray-100">
                                                {order.order_items?.[0]?.product?.name || 'Inquiry Order'}
                                            </h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                                {order.order_items?.length} {order.order_items?.length === 1 ? 'Item' : 'Items'} • Total: <span className="font-bold text-gray-900 dark:text-white">{order.total_price} MAD</span>
                                            </p>
                                        </div>

                                        <div className="flex -space-x-3 overflow-hidden p-1">
                                            {order.order_items?.slice(0, 4).map((item, i) => (
                                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-800 bg-gray-100 dark:bg-gray-900 overflow-hidden shadow-sm">
                                                    <img
                                                        src={item.product?.image ? `${import.meta.env.VITE_API_URL}/storage/${item.product.image}` : '/api/placeholder/40/40'}
                                                        alt=""
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            ))}
                                            {order.order_items?.length > 4 && (
                                                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-800 bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-[10px] font-bold text-gray-600 dark:text-gray-300">
                                                    +{order.order_items.length - 4}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button
                                            onClick={() => navigate(`/order/${order.id}`)}
                                            className="px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-2xl text-sm font-bold transition flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-700"
                                        >
                                            <Eye size={18} />
                                            Details
                                        </button>

                                        {order.status === 'delivered' && (
                                            <button
                                                onClick={() => handleReorder(order)}
                                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                                            >
                                                <RefreshCw size={18} />
                                                Buy Again
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Pagination */}
            {!loading && totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-8">
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="p-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                    >
                        <ChevronDown size={20} className="transform rotate-90" />
                    </button>

                    <div className="flex gap-2">
                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`w-10 h-10 rounded-xl font-bold transition ${currentPage === i + 1
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white dark:bg-gray-800 text-gray-500 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                    >
                        <ChevronDown size={20} className="transform -rotate-90" />
                    </button>
                </div>
            )}

            {/* Order Details Modal */}
            <AnimatePresence>
                {selectedOrder && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedOrder(null)}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white dark:bg-gray-900 rounded-[2.5rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md p-8 flex justify-between items-center border-b border-gray-100 dark:border-gray-800">
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900 dark:text-white">Order Details</h2>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-blue-600 dark:text-blue-400 font-bold">#{selectedOrder.id}</span>
                                        <span className="text-gray-400">•</span>
                                        <span className="text-gray-500 text-sm">
                                            {new Date(selectedOrder.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                                <button onClick={() => setSelectedOrder(null)} className="p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-2xl transition">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-8 space-y-8">
                                {/* Items */}
                                <div>
                                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Ordered Items</h3>
                                    <div className="space-y-4">
                                        {selectedOrder.order_items?.map((item, i) => (
                                            <div key={i} className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-800/50">
                                                <div className="w-20 h-20 rounded-xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 flex-shrink-0">
                                                    <img
                                                        src={item.product?.image ? `${import.meta.env.VITE_API_URL}/storage/${item.product.image}` : '/api/placeholder/80/80'}
                                                        alt=""
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1 flex flex-col justify-center">
                                                    <h4 className="font-bold text-gray-900 dark:text-white">{item.product?.name}</h4>
                                                    <div className="flex justify-between items-center mt-2">
                                                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                                        <p className="font-black text-gray-900 dark:text-white">{item.price} MAD</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Summary */}
                                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-[2rem] p-6 space-y-4 border border-gray-100 dark:border-gray-800/50">
                                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Order Summary</h3>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Subtotal</span>
                                            <span className="font-bold text-gray-900 dark:text-white">{selectedOrder.sub_total} MAD</span>
                                        </div>
                                        {selectedOrder.discount > 0 && (
                                            <div className="flex justify-between text-sm">
                                                <span className="text-emerald-500">Discount</span>
                                                <span className="font-bold text-emerald-500">-{selectedOrder.discount} MAD</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Shipping</span>
                                            <span className="font-bold text-emerald-500">FREE</span>
                                        </div>
                                        <div className="pt-4 mt-2 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
                                            <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                                            <span className="text-2xl font-black text-blue-600 dark:text-blue-400 font-serif">{selectedOrder.total_price} MAD</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Status History Placeholder */}
                                <div className="px-2">
                                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Current Progress</h3>
                                    <div className="relative">
                                        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800"></div>
                                        <div className="space-y-8 relative">
                                            {[
                                                { status: 'Order Placed', completed: true, date: selectedOrder.created_at },
                                                { status: selectedOrder.status === 'canceled' ? 'Canceled' : 'Processing', completed: selectedOrder.status !== 'pending' && selectedOrder.status !== 'canceled' },
                                                { status: 'Delivery', completed: selectedOrder.status === 'delivered' }
                                            ].map((step, i) => (
                                                <div key={i} className="flex gap-6 items-center">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${step.completed ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                                                        }`}>
                                                        {step.completed ? <Check size={16} /> : <div className="w-2 h-2 rounded-full bg-current"></div>}
                                                    </div>
                                                    <div>
                                                        <p className={`font-bold ${step.completed ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>{step.status}</p>
                                                        {step.date && <p className="text-xs text-gray-400 uppercase">{new Date(step.date).toLocaleDateString()}</p>}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-3 pt-4">
                                    <button className="w-full py-4 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black transition active:scale-95 flex items-center justify-center gap-2" onClick={() => handleExportInvoice(selectedOrder)}>
                                        <Download size={20} />
                                        Download Invoice
                                    </button>
                                    <button className="w-full py-4 rounded-2xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold transition flex items-center justify-center gap-2" onClick={() => setSelectedOrder(null)}>
                                        <ArrowLeft size={18} />
                                        Back to List
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UserOrders;
