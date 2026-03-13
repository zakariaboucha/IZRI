import { createPortal } from "react-dom";
import { FiTriangle, FiX, FiAlertTriangle } from "react-icons/fi";
import { motion } from "framer-motion";

export default function ConfirmDeleteModal({ title, message, onConfirm, closeModal, loading }) {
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
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative bg-white dark:bg-[#1C1F26] w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800"
      >
        <div className="p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-red-50 dark:bg-red-900/10 rounded-2xl flex items-center justify-center mb-6 border border-red-100 dark:border-red-900/20 rotate-12 transition-transform hover:rotate-0">
            <FiAlertTriangle className="text-red-500" size={32} />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{title || "Confirm Deletion"}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed px-4">
            {message || "Are you sure you want to delete this item? This action cannot be undone."}
          </p>
        </div>

        <div className="bg-gray-50/50 dark:bg-gray-800/20 px-8 py-6 flex gap-3">
          <button 
            onClick={closeModal} 
            disabled={loading}
            className="flex-1 px-6 py-3.5 rounded-2xl font-bold text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 transition-all border border-gray-200 dark:border-gray-700 active:scale-95 disabled:opacity-50"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm} 
            disabled={loading}
            className="flex-1 px-6 py-3.5 rounded-2xl font-bold bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-200 dark:shadow-red-900/20 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : "Delete Now"}
          </button>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}