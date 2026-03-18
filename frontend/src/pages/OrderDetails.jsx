import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  User, 
  CreditCard,
  ChevronLeft,
  ArrowRight,
  ExternalLink,
  Printer,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BackAxios from '../api/axios';
import { getImageUrl } from '../api/utils';
import { useAuth } from '../context/userContext';

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    setLoading(true);
    try {
      const response = await BackAxios.get(`/api/orders/${id}`);
      if (response.data.success) {
        setOrder(response.data.order);
      } else {
        setError(response.data.message || 'Failed to fetch order');
      }
    } catch (err) {
      console.error('Error fetching order:', err);
      setError(err.response?.data?.message || 'Order not found or unauthorized');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (newStatus) => {
    if (!window.confirm(`Are you sure you want to change order status to ${newStatus}?`)) return;
    
    setUpdating(true);
    try {
      const response = await BackAxios.patch(`/api/admin/orders/${id}/status`, { status: newStatus });
      if (response.data.success) {
        setOrder({ ...order, status: newStatus });
      }
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status: ' + (err.response?.data?.message || 'Server error'));
    } finally {
      setUpdating(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800';
      case 'confirmed': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      case 'processing': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800';
      case 'shipped': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800';
      case 'delivered': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'canceled': 
      case 'cancelled': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400 border-gray-200 dark:border-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'processing': return <Loader2 className="w-4 h-4 animate-spin" />;
      case 'shipped': return <Truck className="w-4 h-4" />;
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      case 'canceled': 
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const trackingSteps = [
    { label: 'Pending', status: 'pending', icon: Clock },
    { label: 'Confirmed', status: 'confirmed', icon: CheckCircle },
    { label: 'Processing', status: 'processing', icon: Package },
    { label: 'Shipped', status: 'shipped', icon: Truck },
    { label: 'Delivered', status: 'delivered', icon: CheckCircle },
  ];

  const currentStepIndex = trackingSteps.findIndex(step => step.status === order?.status?.toLowerCase());

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#000]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-500 font-medium tracking-widest uppercase text-xs">Loading Order Details</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#000] px-4">
        <div className="max-w-md w-full bg-white dark:bg-[#111] p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600">
            <AlertCircle size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-2">Order Not Found</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">{error}</p>
          <button 
            onClick={() => navigate('/shop')}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-blue-500/20"
          >
            Go to Shop
          </button>
        </div>
      </div>
    );
  }

  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#000] pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <button 
              onClick={() => navigate(-1)}
              className="group flex items-center gap-2 text-gray-500 hover:text-black dark:hover:text-white transition-colors mb-4 font-medium"
            >
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Orders
            </button>
            <div className="flex flex-wrap items-center gap-4 mb-2">
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">Order #{order.id}</h1>
              <div className={`px-4 py-1.5 rounded-full border text-sm font-bold flex items-center gap-2 ${getStatusColor(order.status)}`}>
                {getStatusIcon(order.status)}
                {order.status?.toUpperCase()}
              </div>
            </div>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              Placed on {new Date(order.created_at).toLocaleDateString('en-US', { dateStyle: 'long' })} at {new Date(order.created_at).toLocaleTimeString('en-US', { timeStyle: 'short' })}
            </p>
          </div>
          
          <div className="flex gap-3">
            <button className="p-3 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl hover:bg-gray-50 dark:hover:bg-[#181818] transition-colors" title="Print Order">
              <Printer className="w-5 h-5" />
            </button>
            {isAdmin && (
              <div className="flex gap-2">
                <select 
                  className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-2 font-bold text-sm outline-none focus:ring-2 ring-blue-500"
                  value={order.status}
                  onChange={(e) => handleUpdateStatus(e.target.value)}
                  disabled={updating}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="canceled">Canceled</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Tracking Progress (Clients only or relevant for order) */}
        {order.status?.toLowerCase() !== 'canceled' && order.status?.toLowerCase() !== 'cancelled' && (
          <div className="bg-white dark:bg-[#111] rounded-[2.5rem] p-8 md:p-12 mb-8 border border-gray-100 dark:border-gray-800 shadow-sm overflow-x-auto">
            <h2 className="text-xl font-bold mb-10 text-gray-900 dark:text-white">Order Tracking</h2>
            <div className="relative flex justify-between min-w-[600px]">
              {/* Progress Line */}
              <div className="absolute top-6 left-0 right-0 h-1 bg-gray-100 dark:bg-gray-800 -z-0">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentStepIndex / (trackingSteps.length - 1)) * 100}%` }}
                  className="h-full bg-blue-600"
                />
              </div>
              
              {trackingSteps.map((step, idx) => {
                const Icon = step.icon;
                const isCompleted = idx <= currentStepIndex;
                const isCurrent = idx === currentStepIndex;
                
                return (
                  <div key={idx} className="relative z-10 flex flex-col items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isCompleted 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                    } ${isCurrent ? 'ring-4 ring-blue-100 dark:ring-blue-900/30 scale-110' : ''}`}>
                      <Icon size={20} />
                    </div>
                    <span className={`text-sm font-bold tracking-tight ${isCompleted ? 'text-black dark:text-white' : 'text-gray-400'}`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Order Items */}
            <div className="bg-white dark:bg-[#111] rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Order Items</h2>
                <span className="text-gray-400 font-medium">{order.order_items?.length || 0} Products</span>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {order.order_items?.map((item) => (
                  <div key={item.id} className="p-8 flex gap-6 hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                    <div className="w-24 h-24 bg-gray-100 dark:bg-gray-900 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-100 dark:border-gray-800">
                      <img 
                        src={getImageUrl(item.product?.image)} 
                        alt={item.product?.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">{item.product?.name}</h3>
                        <p className="font-bold text-lg text-gray-900 dark:text-white">{(parseFloat(item.price) + parseFloat(item.lens_extra_price || 0)).toFixed(2)} MAD</p>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500 font-medium">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-300" /> {item.color || 'Default'}</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-300" /> {item.size || 'Standard'}</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-300" /> Qty: {item.quantity}</span>
                      </div>
                      {item.lens_type && (
                        <div className="mt-3 px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg inline-block">
                          Lens: {item.lens_type} {parseFloat(item.lens_extra_price) > 0 && `(+${item.lens_extra_price} MAD)`}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer & Shipping Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-[#111] rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 text-gray-100 dark:text-white/5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                  <User size={80} />
                </div>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                  <User className="text-blue-600 w-5 h-5" />
                  Customer Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Full Name</p>
                    <p className="font-bold text-lg text-gray-900 dark:text-white">{order.name}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Email Address</p>
                    <p className="font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                      {order.email}
                      <a href={`mailto:${order.email}`} className="text-blue-500 hover:scale-110 transition-transform"><ExternalLink size={14} /></a>
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Phone Number</p>
                    <p className="font-bold text-gray-900 dark:text-white">{order.phone}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-[#111] rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 text-gray-100 dark:text-white/5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                  <MapPin size={80} />
                </div>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                  <MapPin className="text-red-500 w-5 h-5" />
                  Shipping Address
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Street Address</p>
                    <p className="font-bold leading-relaxed text-gray-900 dark:text-white">{order.address}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">City / Region</p>
                    <p className="font-bold text-gray-900 dark:text-white">{order.city}</p>
                  </div>
                  {order.order_notes && (
                    <div className="p-4 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-900/30">
                      <p className="text-xs font-bold text-amber-600 dark:text-amber-500 uppercase tracking-widest mb-1">Order Notes</p>
                      <p className="text-sm font-medium italic">"{order.order_notes}"</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Sidebar Summary */}
          <div className="space-y-8">
            
            {/* Price Summary */}
            <div className="bg-white dark:bg-[#111] text-gray-900 dark:text-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden">
               {/* Aesthetic Decoration */}
               <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl" />
               <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-3xl" />
               
               <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                 <CreditCard className="w-6 h-6 text-blue-600" />
                 Order Summary
               </h3>
               
               <div className="space-y-5">
                 <div className="flex justify-between items-center text-gray-500 dark:text-gray-400 font-medium font-sans">
                   <span>Subtotal</span>
                   <span className="text-gray-900 dark:text-white">{parseFloat(order.sub_total || 0).toFixed(2)} MAD</span>
                 </div>
                 
                 {parseFloat(order.discount) > 0 && (
                   <div className="flex justify-between items-center text-green-600 dark:text-green-500 font-bold">
                     <span className="flex items-center gap-2">
                       Discount 
                       {order.coupon && <span className="text-[10px] px-2 py-0.5 bg-green-100 dark:bg-green-900/30 rounded-full">{order.coupon.code}</span>}
                     </span>
                     <span>-{parseFloat(order.discount).toFixed(2)} MAD</span>
                   </div>
                 )}
                 
                 <div className="flex justify-between items-center text-gray-500 dark:text-gray-400 font-medium">
                   <span>Shipping</span>
                   <span className="text-green-600 dark:text-green-500 font-bold uppercase text-xs tracking-widest">Free</span>
                 </div>

                 <div className="flex justify-between items-center text-gray-500 dark:text-gray-400 font-medium">
                   <span>Estimated Tax</span>
                   <span className="text-gray-900 dark:text-white">0.00 MAD</span>
                 </div>

                 <div className="pt-6 mt-6 border-t border-gray-100 dark:border-gray-800">
                   <div className="flex justify-between items-end">
                     <div>
                       <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-1">Total Amount</p>
                       <p className="text-4xl font-extrabold tracking-tighter text-blue-600 dark:text-blue-500">{parseFloat(order.total_price || 0).toFixed(2)} MAD</p>
                     </div>
                     <div className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                       MAD
                     </div>
                   </div>
                 </div>
               </div>
            </div>

            {/* Payment Info */}
            <div className="bg-white dark:bg-[#111] rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                  <CreditCard className="text-green-600 w-5 h-5" />
                  Payment Information
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Method</span>
                    <span className="font-bold text-gray-900 dark:text-white">{order.payment_method || 'Cash on Delivery'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Status</span>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      order.payment_status === 'paid' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30' 
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30'
                    }`}>
                      {order.payment_status || 'Unpaid'}
                    </span>
                  </div>
                </div>
            </div>

            {/* Support Box */}
            <div className="bg-blue-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:rotate-12 transition-transform duration-500">
                <Phone size={60} />
              </div>
              <h3 className="text-lg font-bold mb-2">Need help?</h3>
              <p className="text-blue-100 text-sm mb-6 leading-relaxed">If you have any questions about your order, our dedicated team is here to help.</p>
              <button className="flex items-center gap-2 font-bold group">
                Contact Support <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;