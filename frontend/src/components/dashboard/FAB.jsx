import React from 'react';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FAB = () => {
    const navigate = useNavigate();

    return (
        <motion.div
            className="fixed bottom-8 right-8 flex flex-col items-end gap-3 z-[100]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
        >
            <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/')}
                className="flex items-center gap-3 px-6 py-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 text-gray-800 dark:text-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.3)] hover:shadow-blue-500/20 transition-all group"
            >
                <div className="p-1.5 bg-blue-500 rounded-lg text-white group-hover:rotate-12 transition-transform">
                    <Home size={18} />
                </div>
                <span className="font-bold text-sm tracking-tight pr-1">Back to Home</span>
            </motion.button>
        </motion.div>
    );
};

export default FAB;
