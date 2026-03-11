import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, colorClass = "text-blue-500", bgClass = "bg-blue-100 dark:bg-blue-900/30" }) => {
    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="glass rounded-2xl p-6 flex flex-col justify-between"
        >
            <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${bgClass}`}>
                    <Icon className={`w-6 h-6 ${colorClass}`} />
                </div>
            </div>

            {trend && (
                <div className="flex items-center text-sm mt-2">
                    <span className={`font-semibold ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                        {trend === 'up' ? '↑' : '↓'} {trendValue}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
                </div>
            )}
        </motion.div>
    );
};

export default StatCard;
