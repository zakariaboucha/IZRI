import React from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { FiX, FiCalendar, FiUser, FiMail, FiClock, FiCheck } from "react-icons/fi";

export default function AppointmentDetailsModal({ appointment, closeModal, updateStatus }) {
    if (!appointment) return null;

    const statusColors = {
        pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
        confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
        canceled: "bg-rose-50 text-rose-700 border-rose-200"
    };

    return createPortal(
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            {/* Animated Backdrop */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeModal}
                className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            />

            {/* Modal Content */}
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
                            <FiCalendar size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Appointment Info
                            </h2>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${statusColors[appointment.status]}`}>
                                {appointment.status}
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
                                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Client</p>
                                    <p className="text-sm text-gray-900 dark:text-gray-100">{appointment.user?.name || 'Unknown'}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="mt-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500">
                                    <FiMail size={16} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email Address</p>
                                    <p className="text-sm text-gray-900 dark:text-gray-100 truncate max-w-[180px]">{appointment.user?.email || 'No Email'}</p>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="mt-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500">
                                    <FiCalendar size={16} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Schedule Date</p>
                                    <p className="text-sm text-gray-900 dark:text-gray-100 font-bold">{appointment.date}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="mt-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500">
                                    <FiClock size={16} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Preferred Time</p>
                                    <p className="text-sm text-gray-900 dark:text-gray-100 font-bold">{appointment.time ? appointment.time.substring(0, 5) : 'N/A'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Appointment Notes */}
                    <div className="space-y-3">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Client Notes</h3>
                        <div className="bg-gray-50/50 dark:bg-gray-800/30 p-5 rounded-[24px] border border-gray-100 dark:border-gray-800 text-sm text-gray-600 dark:text-gray-400 leading-relaxed italic">
                            {appointment.notes || "No notes provided for this appointment."}
                        </div>
                    </div>

                    {/* Pipeline Actions */}
                    <div className="pt-2">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1 mb-4">Appointment Pipeline</h3>
                        <div className="flex flex-wrap gap-3">
                            {appointment.status === "pending" && (
                                <>
                                    <button 
                                        onClick={() => { updateStatus(appointment.id, 'confirmed'); closeModal(); }}
                                        className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-blue-200 dark:shadow-blue-900/20"
                                    >
                                        Confirm Booking <FiCheck />
                                    </button>
                                    <button 
                                        onClick={() => { updateStatus(appointment.id, 'canceled'); closeModal(); }}
                                        className="px-6 py-2.5 bg-gray-100 hover:bg-rose-50 text-gray-600 hover:text-rose-600 rounded-xl text-xs font-bold transition-all active:scale-95 border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-rose-900/20"
                                    >
                                        Decline
                                    </button>
                                </>
                            )}
                            {appointment.status === "confirmed" && (
                                <button 
                                    onClick={() => { updateStatus(appointment.id, 'canceled'); closeModal(); }}
                                    className="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-rose-200 dark:shadow-rose-900/20"
                                >
                                    Cancel Appointment <FiX />
                                </button>
                            )}
                            {(appointment.status === "canceled") && (
                                <button 
                                    onClick={() => { updateStatus(appointment.id, 'pending'); closeModal(); }}
                                    className="px-6 py-2.5 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 rounded-xl text-xs font-bold transition-all active:scale-95"
                                >
                                    Reset to Pending
                                </button>
                            )}
                            <div className="flex-1" />
                            <button
                                onClick={closeModal}
                                className="px-6 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl text-xs font-bold transition-all active:scale-95"
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>,
        document.body
    );
}
