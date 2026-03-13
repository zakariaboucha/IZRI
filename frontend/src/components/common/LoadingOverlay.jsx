import React from 'react';
import { motion } from 'framer-motion';

export default function LoadingOverlay({ message = "Loading..." }) {
  return (
    <div className="absolute inset-0 bg-white/40 dark:bg-black/40 backdrop-blur-sm flex justify-center items-center z-[9999] rounded-xl overflow-hidden pointer-events-auto">
      <div className="flex flex-col items-center gap-4">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-100 dark:border-blue-900/30 border-t-blue-600 rounded-full"
        />
        {message && (
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {message}
          </span>
        )}
      </div>
    </div>
  );
}