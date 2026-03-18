import React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiShoppingBag, FiUser, FiTruck, FiAtSign, FiDollarSign, FiBox, FiCheckCircle } from "react-icons/fi";
import BackAxios from "../../api/axios";
import toast from "react-hot-toast";

export default function OrderDetailsModal({ order, closeModal, refresh }) {

  const handleStatusChange = async (status) => {
    try {
      const response = await BackAxios.patch(`/api/admin/orders/${order.id}/status`, { status });
      toast.success(`Order status updated to ${status}!`);
      refresh();
      closeModal();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status");
    }
  };

  const statusColors = {
    pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    confirmed: 'bg-blue-50 text-blue-700 border-blue-200',
    processing: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    shipped: 'bg-purple-50 text-purple-700 border-purple-200',
    delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    canceled: 'bg-rose-50 text-rose-700 border-rose-200'
  };

  return createPortal(
    <div className="fixed inset-0 flex justify-center items-center z-[1000] p-4">
      {/* Animated Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeModal}
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white dark:bg-[#1C1F26] rounded-[32px] shadow-2xl w-full max-w-2xl border border-gray-100 dark:border-gray-800 flex flex-col overflow-hidden max-h-[90vh]"
      >
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20">
              <FiShoppingBag size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Order #{order.id}
              </h2>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${statusColors[order.status]}`}>
                {order.status}
              </span>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="p-8 space-y-8 overflow-y-auto custom-scrollbar">
          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-8 font-medium">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500">
                  <FiUser size={16} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Customer</p>
                  <p className="text-sm text-gray-900 dark:text-gray-100">{order.user?.name || order.name}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500">
                  <FiAtSign size={16} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email Address</p>
                  <p className="text-sm text-gray-900 dark:text-gray-100 truncate max-w-[180px]">{order.user?.email || order.email}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500">
                  <FiDollarSign size={16} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Total Payment</p>
                  <p className="text-sm font-bold text-blue-600 dark:text-blue-400">{parseFloat(order.total_price).toFixed(2)} MAD</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500">
                  <FiBox size={16} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Items Count</p>
                  <p className="text-sm text-gray-900 dark:text-gray-100">{(order.orderItems || []).length} Products</p>
                </div>
              </div>
            </div>
          </div>

          {/* Product Items */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Order Items</h3>
            <div className="bg-gray-50/50 dark:bg-gray-800/30 rounded-[24px] border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="divide-y divide-gray-100 dark:divide-gray-800/60">
                {(order.orderItems || []).map(item => (
                  <div key={item.id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 flex items-center justify-center p-1 overflow-hidden">
                        {item.product?.image ? (
                          <img src={`http://localhost:8000/storage/${item.product.image}`} className="w-full h-full object-cover rounded-lg" />
                        ) : (
                          <FiBox className="text-gray-400" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{item.product?.name}</p>
                        <p className="text-xs text-gray-500">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold dark:text-gray-200">{(parseFloat(item.price) * item.quantity).toFixed(2)} MAD</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1 mb-4">Pipeline Actions</h3>
            <div className="flex flex-wrap gap-2">
              {order.status === "pending" && (
                <>
                  <button onClick={() => handleStatusChange("confirmed")} className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-2">Confirm Order <FiCheckCircle /></button>
                  <button onClick={() => handleStatusChange("processing")} className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-2">Start Processing</button>
                  <button onClick={() => handleStatusChange("canceled")} className="px-4 py-2.5 bg-gray-100 hover:bg-rose-50 text-gray-600 hover:text-rose-600 rounded-xl text-xs font-bold transition-all active:scale-95">Cancel</button>
                </>
              )}
              {order.status === "confirmed" && (
                <>
                  <button onClick={() => handleStatusChange("processing")} className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-2">Process Now</button>
                  <button onClick={() => handleStatusChange("shipped")} className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-2">Ship Order <FiTruck /></button>
                </>
              )}
              {order.status === "processing" && (
                <button onClick={() => handleStatusChange("shipped")} className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-2">Collect and Ship <FiTruck /></button>
              )}
              {order.status === "shipped" && (
                <button onClick={() => handleStatusChange("delivered")} className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-2">Mark Delivered <FiCheckCircle /></button>
              )}
              {(order.status === "delivered" || order.status === "canceled") && (
                <button onClick={() => handleStatusChange("pending")} className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 rounded-xl text-xs font-bold transition-all active:scale-95">Reset Pipeline</button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}