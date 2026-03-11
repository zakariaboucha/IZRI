// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Package,
//   Calendar,
//   DollarSign,
//   CreditCard,
//   Eye,
//   Search,
//   Filter,
//   ChevronDown,
//   ChevronUp,
//   Download,
//   RefreshCw,
//   X,
//   Check,
//   Clock,
//   Truck,
//   MapPin,
//   FileText,
//   ArrowLeft,
//   Loader2,
//   ShoppingCart,
//   AlertCircle,
//   TrendingUp
// } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// // Sample order data for testing
// const sampleOrders = [
//   {
//     id: "ORD-2024-001",
//     date: "2024-03-15",
//     total: 345.98,
//     status: "delivered",
//     paymentMethod: "Credit Card",
//     items: [
//       {
//         id: 1,
//         name: "Ray-Ban RB3025 Aviator Classic",
//         price: 189.99,
//         discountPrice: 149.99,
//         quantity: 1,
//         image: "/api/placeholder/100/100"
//       },
//       {
//         id: 2,
//         name: "Oakley Holbrook Prizm Sunglasses",
//         price: 221.00,
//         quantity: 1,
//         image: "/api/placeholder/100/100"
//       }
//     ],
//     shippingAddress: {
//       name: "John Doe",
//       street: "123 Main St",
//       city: "New York",
//       state: "NY",
//       zip: "10001",
//       phone: "+1 234-567-8900"
//     },
//     trackingNumber: "TRK123456789",
//     deliveryDate: "2024-03-18",
//     orderTimeline: [
//       { status: "Order Placed", date: "2024-03-15", time: "10:30 AM", completed: true },
//       { status: "Order Confirmed", date: "2024-03-15", time: "11:00 AM", completed: true },
//       { status: "Shipped", date: "2024-03-16", time: "2:00 PM", completed: true },
//       { status: "Delivered", date: "2024-03-18", time: "3:30 PM", completed: true }
//     ]
//   },
//   {
//     id: "ORD-2024-002",
//     date: "2024-03-10",
//     total: 425.00,
//     status: "shipped",
//     paymentMethod: "PayPal",
//     items: [
//       {
//         id: 3,
//         name: "Gucci GG0356S Round Sunglasses",
//         price: 425.00,
//         discountPrice: 389.99,
//         quantity: 1,
//         image: "/api/placeholder/100/100"
//       }
//     ],
//     shippingAddress: {
//       name: "John Doe",
//       street: "123 Main St",
//       city: "New York",
//       state: "NY",
//       zip: "10001",
//       phone: "+1 234-567-8900"
//     },
//     trackingNumber: "TRK987654321",
//     estimatedDelivery: "2024-03-20",
//     orderTimeline: [
//       { status: "Order Placed", date: "2024-03-10", time: "2:15 PM", completed: true },
//       { status: "Order Confirmed", date: "2024-03-10", time: "2:45 PM", completed: true },
//       { status: "Shipped", date: "2024-03-12", time: "10:00 AM", completed: true },
//       { status: "Delivered", date: "Expected", time: "Mar 20", completed: false }
//     ]
//   },
//   {
//     id: "ORD-2024-003",
//     date: "2024-03-18",
//     total: 285.00,
//     status: "pending",
//     paymentMethod: "Credit Card",
//     items: [
//       {
//         id: 4,
//         name: "Persol PO3007V Classic Glasses",
//         price: 285.00,
//         quantity: 1,
//         image: "/api/placeholder/100/100"
//       }
//     ],
//     shippingAddress: {
//       name: "John Doe",
//       street: "123 Main St",
//       city: "New York",
//       state: "NY",
//       zip: "10001",
//       phone: "+1 234-567-8900"
//     },
//     orderTimeline: [
//       { status: "Order Placed", date: "2024-03-18", time: "9:00 AM", completed: true },
//       { status: "Order Confirmed", date: "Processing", time: "", completed: false },
//       { status: "Shipped", date: "Pending", time: "", completed: false },
//       { status: "Delivered", date: "Pending", time: "", completed: false }
//     ]
//   },
//   {
//     id: "ORD-2024-004",
//     date: "2024-03-05",
//     total: 145.00,
//     status: "cancelled",
//     paymentMethod: "Debit Card",
//     items: [
//       {
//         id: 5,
//         name: "Warby Parker Durand Glasses",
//         price: 145.00,
//         quantity: 1,
//         image: "/api/placeholder/100/100"
//       }
//     ],
//     shippingAddress: {
//       name: "John Doe",
//       street: "123 Main St",
//       city: "New York",
//       state: "NY",
//       zip: "10001",
//       phone: "+1 234-567-8900"
//     },
//     cancellationReason: "Customer request",
//     orderTimeline: [
//       { status: "Order Placed", date: "2024-03-05", time: "11:30 AM", completed: true },
//       { status: "Cancelled", date: "2024-03-05", time: "3:00 PM", completed: true }
//     ]
//   },
//   {
//     id: "ORD-2024-005",
//     date: "2024-03-01",
//     total: 670.00,
//     status: "delivered",
//     paymentMethod: "Credit Card",
//     items: [
//       {
//         id: 6,
//         name: "Tom Ford FT5442 Blue Block Glasses",
//         price: 295.00,
//         quantity: 1,
//         image: "/api/placeholder/100/100"
//       },
//       {
//         id: 7,
//         name: "Prada PR 16WV Sunglasses",
//         price: 345.00,
//         discountPrice: 299.99,
//         quantity: 1,
//         image: "/api/placeholder/100/100"
//       }
//     ],
//     shippingAddress: {
//       name: "John Doe",
//       street: "123 Main St",
//       city: "New York",
//       state: "NY",
//       zip: "10001",
//       phone: "+1 234-567-8900"
//     },
//     trackingNumber: "TRK456789123",
//     deliveryDate: "2024-03-05",
//     orderTimeline: [
//       { status: "Order Placed", date: "2024-03-01", time: "4:00 PM", completed: true },
//       { status: "Order Confirmed", date: "2024-03-01", time: "4:30 PM", completed: true },
//       { status: "Shipped", date: "2024-03-02", time: "11:00 AM", completed: true },
//       { status: "Delivered", date: "2024-03-05", time: "2:00 PM", completed: true }
//     ]
//   }
// ];

// // Status badge component
// const StatusBadge = ({ status }) => {
//   const statusConfig = {
//     pending: { color: 'orange', icon: Clock, text: 'Pending' },
//     shipped: { color: 'blue', icon: Truck, text: 'Shipped' },
//     delivered: { color: 'green', icon: Check, text: 'Delivered' },
//     cancelled: { color: 'red', icon: X, text: 'Cancelled' }
//   };

//   const config = statusConfig[status] || statusConfig.pending;
//   const Icon = config.icon;

//   return (
//     <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-${config.color}-100 text-${config.color}-800 dark:bg-${config.color}-900 dark:text-${config.color}-200`}>
//       <Icon size={12} />
//       {config.text}
//     </span>
//   );
// };

// const Orders = () => {
//   const navigate = useNavigate();
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');
//   const [dateFilter, setDateFilter] = useState('all');
//   const [selectedOrder, setSelectedOrder] = useState(null);
//   const [showFilters, setShowFilters] = useState(false);
//   const [showToast, setShowToast] = useState({ show: false, message: '', type: '' });
//   const [currentPage, setCurrentPage] = useState(1);
//   const [isSticky, setIsSticky] = useState(false);

//   const ordersPerPage = 5;

//   // Simulate loading orders data
//   useEffect(() => {
//     setTimeout(() => {
//       setOrders(sampleOrders);
//       setLoading(false);
//     }, 1000);
//   }, []);

//   // Handle scroll for sticky filters
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsSticky(window.scrollY > 100);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Filter orders
//   const filteredOrders = orders.filter(order => {
//     const matchesSearch = 
//       order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    
//     const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
//     const orderDate = new Date(order.date);
//     const now = new Date();
//     const matchesDate = 
//       dateFilter === 'all' ||
//       (dateFilter === 'last30' && orderDate >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)) ||
//       (dateFilter === 'last90' && orderDate >= new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000)) ||
//       (dateFilter === 'lastyear' && orderDate >= new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000));

//     return matchesSearch && matchesStatus && matchesDate;
//   });

//   // Pagination
//   const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
//   const paginatedOrders = filteredOrders.slice(
//     (currentPage - 1) * ordersPerPage,
//     currentPage * ordersPerPage
//   );

//   // Toast notification
//   const triggerNotification = (message, type) => {
//     setShowToast({ show: true, message, type });
//     setTimeout(() => {
//       setShowToast({ show: false, message: '', type: '' });
//     }, 3000);
//   };

//   // Reorder functionality
//   const handleReorder = (order) => {
//     triggerNotification(`All items from ${order.id} added to cart 🛒`, 'success');
//     // Here you would typically add items to cart
//   };

//   // Cancel order functionality
//   const handleCancelOrder = (orderId) => {
//     setOrders(prev => prev.map(order => 
//       order.id === orderId 
//         ? { ...order, status: 'cancelled', cancellationReason: 'Customer request' }
//         : order
//     ));
//     triggerNotification('Order cancelled successfully', 'success');
//   };

//   // Export invoice
//   const handleExportInvoice = (order) => {
//     triggerNotification(`Invoice for ${order.id} downloaded 📄`, 'success');
//     // Here you would typically generate and download PDF
//   };

//   // Skeleton loader
//   const OrdersSkeleton = () => (
//     <div className="space-y-4">
//       {[...Array(3)].map((_, index) => (
//         <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-6 animate-pulse">
//           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//             <div className="flex-1 space-y-3">
//               <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
//               <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/6"></div>
//               <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
//             </div>
//             <div className="flex items-center gap-3">
//               <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
//               <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Orders</h1>
//           {OrdersSkeleton()}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Orders</h1>
//           <p className="text-gray-600 dark:text-gray-400">
//             Track and manage your orders
//           </p>
//         </div>

//         {/* Toast Notification */}
//         <AnimatePresence>
//           {showToast.show && (
//             <motion.div
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -50 }}
//               className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
//                 showToast.type === 'success' ? 'bg-green-500' :
//                 showToast.type === 'error' ? 'bg-red-500' :
//                 showToast.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
//               } text-white`}
//             >
//               {showToast.message}
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Search and Filters */}
//         <div className={`bg-white dark:bg-gray-800 rounded-lg p-4 mb-6 transition-all ${
//           isSticky ? 'sticky top-0 z-40 shadow-lg' : 'shadow-sm'
//         }`}>
//           <div className="flex flex-col lg:flex-row gap-4">
//             {/* Search */}
//             <div className="flex-1">
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
//                 <input
//                   type="text"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   placeholder="Search by order number or product name..."
//                   className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
//                 />
//               </div>
//             </div>

//             {/* Filter Toggle */}
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
//             >
//               <Filter size={20} />
//               Filters
//               {showFilters ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
//             </button>
//           </div>

//           {/* Expanded Filters */}
//           <AnimatePresence>
//             {showFilters && (
//               <motion.div
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: 'auto' }}
//                 exit={{ opacity: 0, height: 0 }}
//                 className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
//               >
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   {/* Status Filter */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                       Order Status
//                     </label>
//                     <select
//                       value={statusFilter}
//                       onChange={(e) => setStatusFilter(e.target.value)}
//                       className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
//                     >
//                       <option value="all">All Status</option>
//                       <option value="pending">Pending</option>
//                       <option value="shipped">Shipped</option>
//                       <option value="delivered">Delivered</option>
//                       <option value="cancelled">Cancelled</option>
//                     </select>
//                   </div>

//                   {/* Date Filter */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                       Date Range
//                     </label>
//                     <select
//                       value={dateFilter}
//                       onChange={(e) => setDateFilter(e.target.value)}
//                       className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
//                     >
//                       <option value="all">All Time</option>
//                       <option value="last30">Last 30 Days</option>
//                       <option value="last90">Last 90 Days</option>
//                       <option value="lastyear">Last Year</option>
//                     </select>
//                   </div>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>

//         {/* Orders List */}
//         {filteredOrders.length === 0 ? (
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="bg-white dark:bg-gray-800 rounded-lg p-12 text-center"
//           >
//             <Package className="mx-auto h-16 w-16 text-gray-400 mb-4" />
//             <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
//               No orders found
//             </h2>
//             <p className="text-gray-600 dark:text-gray-400 mb-4">
//               {searchTerm || statusFilter !== 'all' || dateFilter !== 'all'
//                 ? 'Try adjusting your filters or search terms'
//                 : 'You haven\'t placed any orders yet'}
//             </p>
//             <button
//               onClick={() => navigate('/products')}
//               className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto"
//             >
//               <ShoppingCart size={20} />
//               Start Shopping
//             </button>
//           </motion.div>
//         ) : (
//           <>
//             <div className="space-y-4 mb-6">
//               {paginatedOrders.map((order) => (
//                 <motion.div
//                   key={order.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
//                 >
//                   <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//                     {/* Order Info */}
//                     <div className="flex-1">
//                       <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
//                         <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
//                           {order.id}
//                         </h3>
//                         <StatusBadge status={order.status} />
//                       </div>
                      
//                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm text-gray-600 dark:text-gray-400">
//                         <div className="flex items-center gap-2">
//                           <Calendar size={16} />
//                           <span>{new Date(order.date).toLocaleDateString()}</span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <DollarSign size={16} />
//                           <span>${order.total.toFixed(2)}</span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <CreditCard size={16} />
//                           <span>{order.paymentMethod}</span>
//                         </div>
//                       </div>

//                       {/* Items Preview */}
//                       <div className="mt-3 flex items-center gap-2">
//                         <span className="text-sm text-gray-600 dark:text-gray-400">
//                           {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
//                         </span>
//                         <div className="flex -space-x-2">
//                           {order.items.slice(0, 3).map((item, index) => (
//                             <img
//                               key={index}
//                               src={item.image}
//                               alt={item.name}
//                               className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800"
//                             />
//                           ))}
//                           {order.items.length > 3 && (
//                             <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center text-xs font-medium text-gray-600 dark:text-gray-400">
//                               +{order.items.length - 3}
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </div>

//                     {/* Actions */}
//                     <div className="flex flex-col sm:flex-row gap-2">
//                       <button
//                         onClick={() => setSelectedOrder(order)}
//                         className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
//                       >
//                         <Eye size={16} />
//                         View Details
//                       </button>
                      
//                       {order.status === 'pending' && (
//                         <button
//                           onClick={() => handleCancelOrder(order.id)}
//                           className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors flex items-center justify-center gap-2"
//                         >
//                           <X size={16} />
//                           Cancel
//                         </button>
//                       )}
                      
//                       {order.status === 'delivered' && (
//                         <>
//                           <button
//                             onClick={() => handleReorder(order)}
//                             className="px-4 py-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors flex items-center justify-center gap-2"
//                           >
//                             <RefreshCw size={16} />
//                             Reorder
//                           </button>
//                           <button
//                             onClick={() => handleExportInvoice(order)}
//                             className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
//                           >
//                             <Download size={16} />
//                             Invoice
//                           </button>
//                         </>
//                       )}
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>

//             {/* Pagination */}
//             {totalPages > 1 && (
//               <div className="flex justify-center items-center gap-2">
//                 <button
//                   onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//                   disabled={currentPage === 1}
//                   className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700"
//                 >
//                   Previous
//                 </button>
                
//                 {[...Array(totalPages)].map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setCurrentPage(index + 1)}
//                     className={`px-3 py-2 rounded-lg ${
//                       currentPage === index + 1
//                         ? 'bg-blue-600 text-white'
//                         : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
//                     }`}
//                   >
//                     {index + 1}
//                   </button>
//                 ))}
                
//                 <button
//                   onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//                   disabled={currentPage === totalPages}
//                   className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700"
//                 >
//                   Next
//                 </button>
//               </div>
//             )}
//           </>
//         )}

//         {/* Order Details Modal */}
//         <AnimatePresence>
//           {selectedOrder && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
//               onClick={() => setSelectedOrder(null)}
//             >
//               <motion.div
//                 initial={{ scale: 0.9, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 exit={{ scale: 0.9, opacity: 0 }}
//                 className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 <div className="p-6">
//                   {/* Modal Header */}
//                   <div className="flex justify-between items-start mb-6">
//                     <div>
//                       <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
//                         Order Details
//                       </h2>
//                       <div className="flex items-center gap-3">
//                         <span className="text-lg font-medium text-gray-700 dark:text-gray-300">
//                           {selectedOrder.id}
//                         </span>
//                         <StatusBadge status={selectedOrder.status} />
//                       </div>
//                     </div>
//                     <button
//                       onClick={() => setSelectedOrder(null)}
//                       className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
//                     >
//                       <X size={20} />
//                     </button>
//                   </div>

//                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                     {/* Order Items */}
//                     <div className="lg:col-span-2">
//                       <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                         Order Items
//                       </h3>
//                       <div className="space-y-4">
//                         {selectedOrder.items.map((item) => {
//                           const hasDiscount = item.discountPrice && Number(item.discountPrice) < Number(item.price);
//                           const currentPrice = hasDiscount ? Number(item.discountPrice) : Number(item.price);

//                           return (
//                             <div key={item.id} className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
//                               <img
//                                 src={item.image}
//                                 alt={item.name}
//                                 className="w-20 h-20 object-cover rounded-lg"
//                               />
//                               <div className="flex-1">
//                                 <h4 className="font-medium text-gray-900 dark:text-white mb-1">
//                                   {item.name}
//                                 </h4>
//                                 <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
//                                   Quantity: {item.quantity}
//                                 </p>
//                                 <div className="flex items-center gap-2">
//                                   {hasDiscount ? (
//                                     <>
//                                       <span className="font-semibold text-blue-600 dark:text-blue-400">
//                                         ${currentPrice.toFixed(2)}
//                                       </span>
//                                       <span className="text-sm text-gray-400 line-through">
//                                         ${item.price.toFixed(2)}
//                                       </span>
//                                     </>
//                                   ) : (
//                                     <span className="font-semibold text-gray-900 dark:text-white">
//                                       ${currentPrice.toFixed(2)}
//                                     </span>
//                                   )}
//                                 </div>
//                               </div>
//                               <div className="text-right">
//                                 <div className="font-semibold text-gray-900 dark:text-white">
//                                   ${(currentPrice * item.quantity).toFixed(2)}
//                                 </div>
//                               </div>
//                             </div>
//                           );
//                         })}
//                       </div>

//                       {/* Order Timeline */}
//                       {selectedOrder.orderTimeline && (
//                         <div className="mt-6">
//                           <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                             Order Timeline
//                           </h3>
//                           <div className="space-y-3">
//                             {selectedOrder.orderTimeline.map((step, index) => (
//                               <div key={index} className="flex items-start gap-3">
//                                 <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
//                                   step.completed 
//                                     ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
//                                     : 'bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500'
//                                 }`}>
//                                   {step.completed ? <Check size={16} /> : <Clock size={16} />}
//                                 </div>
//                                 <div className="flex-1">
//                                   <div className="font-medium text-gray-900 dark:text-white">
//                                     {step.status}
//                                   </div>
//                                   <div className="text-sm text-gray-600 dark:text-gray-400">
//                                     {step.date} {step.time && `• ${step.time}`}
//                                   </div>
//                                 </div>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}
//                     </div>

//                     {/* Order Summary */}
//                     <div className="space-y-6">
//                       {/* Order Info */}
//                       <div>
//                         <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                           Order Information
//                         </h3>
//                         <div className="space-y-3 text-sm">
//                           <div className="flex justify-between">
//                             <span className="text-gray-600 dark:text-gray-400">Order Date:</span>
//                             <span className="text-gray-900 dark:text-white">
//                               {new Date(selectedOrder.date).toLocaleDateString()}
//                             </span>
//                           </div>
//                           <div className="flex justify-between">
//                             <span className="text-gray-600 dark:text-gray-400">Payment Method:</span>
//                             <span className="text-gray-900 dark:text-white">
//                               {selectedOrder.paymentMethod}
//                             </span>
//                           </div>
//                           {selectedOrder.trackingNumber && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600 dark:text-gray-400">Tracking Number:</span>
//                               <span className="text-blue-600 dark:text-blue-400 font-medium">
//                                 {selectedOrder.trackingNumber}
//                               </span>
//                             </div>
//                           )}
//                           {selectedOrder.estimatedDelivery && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600 dark:text-gray-400">Est. Delivery:</span>
//                               <span className="text-gray-900 dark:text-white">
//                                 {selectedOrder.estimatedDelivery}
//                               </span>
//                             </div>
//                           )}
//                           {selectedOrder.deliveryDate && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600 dark:text-gray-400">Delivered:</span>
//                               <span className="text-green-600 dark:text-green-400 font-medium">
//                                 {selectedOrder.deliveryDate}
//                               </span>
//                             </div>
//                           )}
//                           {selectedOrder.cancellationReason && (
//                             <div className="flex justify-between">
//                               <span className="text-gray-600 dark:text-gray-400">Cancellation Reason:</span>
//                               <span className="text-red-600 dark:text-red-400">
//                                 {selectedOrder.cancellationReason}
//                               </span>
//                             </div>
//                           )}
//                         </div>
//                       </div>

//                       {/* Shipping Address */}
//                       <div>
//                         <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                           Shipping Address
//                         </h3>
//                         <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
//                           <p className="font-medium text-gray-900 dark:text-white">
//                             {selectedOrder.shippingAddress.name}
//                           </p>
//                           <p>{selectedOrder.shippingAddress.street}</p>
//                           <p>
//                             {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zip}
//                           </p>
//                           <p>{selectedOrder.shippingAddress.phone}</p>
//                         </div>
//                       </div>

//                       {/* Price Summary */}
//                       <div>
//                         <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                           Price Summary
//                         </h3>
//                         <div className="space-y-2 text-sm">
//                           <div className="flex justify-between">
//                             <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
//                             <span className="text-gray-900 dark:text-white">
//                               ${selectedOrder.total.toFixed(2)}
//                             </span>
//                           </div>
//                           <div className="flex justify-between">
//                             <span className="text-gray-600 dark:text-gray-400">Shipping:</span>
//                             <span className="text-green-600 dark:text-green-400">FREE</span>
//                           </div>
//                           <div className="flex justify-between">
//                             <span className="text-gray-600 dark:text-gray-400">Tax:</span>
//                             <span className="text-gray-900 dark:text-white">
//                               ${(selectedOrder.total * 0.08).toFixed(2)}
//                             </span>
//                           </div>
//                           <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
//                             <div className="flex justify-between font-semibold text-gray-900 dark:text-white">
//                               <span>Total:</span>
//                               <span>${(selectedOrder.total * 1.08).toFixed(2)}</span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Actions */}
//                       <div className="space-y-2">
//                         {selectedOrder.status === 'pending' && (
//                           <button
//                             onClick={() => {
//                               handleCancelOrder(selectedOrder.id);
//                               setSelectedOrder(null);
//                             }}
//                             className="w-full px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors flex items-center justify-center gap-2"
//                           >
//                             <X size={16} />
//                             Cancel Order
//                           </button>
//                         )}
                        
//                         {selectedOrder.status === 'delivered' && (
//                           <>
//                             <button
//                               onClick={() => {
//                                 handleReorder(selectedOrder);
//                                 setSelectedOrder(null);
//                               }}
//                               className="w-full px-4 py-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors flex items-center justify-center gap-2"
//                             >
//                               <RefreshCw size={16} />
//                               Reorder Items
//                             </button>
//                             <button
//                               onClick={() => {
//                                 handleExportInvoice(selectedOrder);
//                                 setSelectedOrder(null);
//                               }}
//                               className="w-full px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
//                             >
//                               <Download size={16} />
//                               Download Invoice
//                             </button>
//                           </>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// };

// export default Orders;
