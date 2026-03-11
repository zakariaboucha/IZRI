import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', onClick, hoverEffect = true }) => {
    return (
        <motion.div
            onClick={onClick}
            whileHover={hoverEffect ? { y: -5, scale: 1.01 } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`glass rounded-2xl p-6 ${onClick ? 'cursor-pointer' : ''} ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
