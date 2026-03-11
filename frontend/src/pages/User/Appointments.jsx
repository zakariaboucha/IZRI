import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar,
    Clock,
    Search,
    Filter,
    ChevronDown,
    ChevronUp,
    X,
    CheckCircle2,
    AlertCircle,
    MoreVertical,
    CalendarDays,
    User as UserIcon,
    MessageSquare
} from 'lucide-react';
import appointmentService from '../../services/appointmentService';
import GlassCard from '../../components/dashboard/GlassCard';
import { toast } from 'react-toastify';

const StatusBadge = ({ status }) => {
    const statusConfig = {
        pending: { color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', icon: Clock, text: 'Pending' },
        confirmed: { color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', icon: CheckCircle2, text: 'Confirmed' },
        canceled: { color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: X, text: 'Canceled' },
        completed: { color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400', icon: CheckCircle2, text: 'Completed' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
            <Icon size={14} />
            {config.text}
        </span>
    );
};

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, confirmText, type = 'danger' }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 rounded-3xl p-8 max-w-sm w-full shadow-2xl relative overflow-hidden"
                >
                    <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-20 ${type === 'danger' ? 'bg-red-500' : 'bg-blue-500'}`}></div>

                    <div className="relative z-10 flex flex-col items-center text-center">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg ${type === 'danger' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
                            {type === 'danger' ? <AlertCircle size={32} /> : <Calendar size={32} />}
                        </div>

                        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-3 tracking-tight">
                            {title}
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                            {message}
                        </p>

                        <div className="flex flex-col w-full gap-3">
                            <button
                                onClick={onConfirm}
                                className={`w-full py-4 rounded-2xl font-bold text-white transition-all shadow-lg active:scale-95 ${type === 'danger'
                                    ? 'bg-gradient-to-r from-red-500 to-rose-600 shadow-red-500/25 hover:shadow-red-500/40'
                                    : 'bg-gradient-to-r from-blue-500 to-indigo-600 shadow-blue-500/25 hover:shadow-blue-500/40'
                                    }`}
                            >
                                {confirmText}
                            </button>
                            <button
                                onClick={onClose}
                                className="w-full py-4 rounded-2xl font-bold text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all active:scale-95"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

const UserAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [showFilters, setShowFilters] = useState(false);

    const [modalConfig, setModalConfig] = useState({
        isOpen: false,
        title: '',
        message: '',
        confirmText: '',
        type: 'danger',
        onConfirm: () => { }
    });

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            setLoading(true);
            const response = await appointmentService.getUserAppointments();
            setAppointments(response.data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
            toast.error('Failed to fetch appointments');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = (id) => {
        setModalConfig({
            isOpen: true,
            title: 'Cancel Appointment?',
            message: 'Are you sure you want to cancel this appointment? This action will free up the slot.',
            confirmText: 'Yes, Cancel it',
            type: 'danger',
            onConfirm: async () => {
                try {
                    await appointmentService.cancelAppointment(id);
                    toast.success('Appointment canceled successfully');
                    fetchAppointments();
                } catch (error) {
                    toast.error(error.response?.data?.message || 'Failed to cancel appointment');
                }
                setModalConfig(prev => ({ ...prev, isOpen: false }));
            }
        });
    };

    const handleDelete = (id) => {
        setModalConfig({
            isOpen: true,
            title: 'Delete Appointment?',
            message: 'This will permanently remove the appointment record. This action cannot be undone.',
            confirmText: 'Yes, Delete it',
            type: 'danger',
            onConfirm: async () => {
                try {
                    await appointmentService.deleteAppointment(id);
                    toast.success('Appointment deleted successfully');
                    fetchAppointments();
                } catch (error) {
                    toast.error(error.response?.data?.message || 'Failed to delete appointment');
                }
                setModalConfig(prev => ({ ...prev, isOpen: false }));
            }
        });
    };

    const filteredAppointments = appointments.filter(apt => {
        const matchesSearch =
            apt.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            apt.date.includes(searchTerm);

        const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const generateGoogleCalendarLink = (apt) => {
        const title = encodeURIComponent(`Optique Appointment`);
        const details = encodeURIComponent(`Eye test appointment.\nNotes: ${apt.notes || 'None'}`);
        const location = encodeURIComponent('Optique Store');

        const startDateTime = new Date(`${apt.date}T${apt.time}`);
        const endDateTime = new Date(startDateTime.getTime() + 30 * 60000); // Default 30 mins

        const formatICSDate = (date) => date.toISOString().replace(/-|:|\.\d+/g, '').split('.')[0] + 'Z';
        const dates = `${formatICSDate(startDateTime)}/${formatICSDate(endDateTime)}`;

        return `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dates}`;
    };

    const AppointmentsSkeleton = () => (
        <div className="space-y-4">
            {[...Array(3)].map((_, index) => (
                <div key={index} className="bg-white/50 dark:bg-gray-800/50 backdrop-blur rounded-2xl p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex-1 space-y-3">
                            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
                            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
                        </div>
                        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-32"></div>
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
                        My Appointments
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Manage and track your scheduled eye tests.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchAppointments}
                        className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    >
                        <Clock size={20} className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>
            </motion.div>

            {/* Search and Filters */}
            <GlassCard className="p-4" hoverEffect={false}>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search appointments..."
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
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 overflow-hidden"
                        >
                            <div className="flex flex-wrap gap-2">
                                {['all', 'pending', 'confirmed', 'completed', 'canceled'].map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => setStatusFilter(status)}
                                        className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize transition ${statusFilter === status
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                            }`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </GlassCard>

            {/* Appointments List */}
            {loading ? (
                <AppointmentsSkeleton />
            ) : filteredAppointments.length === 0 ? (
                <GlassCard className="p-12 text-center" hoverEffect={false}>
                    <CalendarDays className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">No appointments found</h2>
                    <p className="text-gray-500 dark:text-gray-400">You don't have any appointments matching your criteria.</p>
                </GlassCard>
            ) : (
                <div className="grid gap-4">
                    {filteredAppointments.map((apt, idx) => (
                        <motion.div
                            key={apt.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <GlassCard className="p-0 overflow-hidden group">
                                <div className="flex flex-col lg:flex-row">
                                    {/* Date/Time Section */}
                                    <div className="lg:w-48 p-6 bg-gray-50 dark:bg-gray-800/50 flex lg:flex-col items-center justify-between lg:justify-center text-center gap-2 border-r border-gray-100 dark:border-gray-700">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-blue-600 uppercase tracking-wider">{new Date(apt.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                                            <span className="text-3xl font-black text-gray-900 dark:text-white">{new Date(apt.date).getDate()}</span>
                                            <span className="text-xs text-gray-500 uppercase">{new Date(apt.date).toLocaleDateString('en-US', { weekday: 'short' })}</span>
                                        </div>
                                        <div className="lg:mt-3 px-3 py-1 bg-white dark:bg-gray-900 rounded-lg shadow-sm flex items-center gap-2">
                                            <Clock size={14} className="text-blue-500" />
                                            <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{apt.time.substring(0, 5)}</span>
                                        </div>
                                    </div>

                                    {/* Info Section */}
                                    <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <StatusBadge status={apt.status} />
                                                <span className="text-xs text-gray-400">ID: {apt.id}</span>
                                            </div>

                                            <div className="space-y-1">
                                                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">{apt.type}</h3>
                                                {apt.notes && (
                                                    <p className="text-sm text-gray-500 dark:text-gray-400 flex items-start gap-2">
                                                        <MessageSquare size={14} className="mt-1 flex-shrink-0" />
                                                        {apt.notes}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            {apt.status === 'confirmed' && (
                                                <a
                                                    href={generateGoogleCalendarLink(apt)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2"
                                                >
                                                    <Calendar size={16} />
                                                    Add to Calendar
                                                </a>
                                            )}
                                            {apt.status === 'pending' && (
                                                <button
                                                    onClick={() => handleCancel(apt.id)}
                                                    className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl text-sm font-bold transition-all border border-red-500/20"
                                                >
                                                    Cancel
                                                </button>
                                            )}
                                            {apt.status === 'canceled' && (
                                                <button
                                                    onClick={() => handleDelete(apt.id)}
                                                    className="px-4 py-2 bg-gray-500/10 hover:bg-gray-500/20 text-gray-500 rounded-xl text-sm font-bold transition-all border border-gray-500/20"
                                                >
                                                    Delete
                                                </button>
                                            )}
                                            <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition">
                                                <MoreVertical size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            )}

            <ConfirmModal
                {...modalConfig}
                onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
            />
        </div>
    );
};

export default UserAppointments;
