import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import BackAxios from "../../api/axios";
import toast from "react-hot-toast";
import LoadingOverlay from "../../components/common/LoadingOverlay";
import ConfirmDeleteModal from "../../components/admin/ConfirmDeleteModal";
import AppointmentDetailsModal from "../../components/admin/AppointmentDetailsModal";
import { motion, AnimatePresence } from "framer-motion";
import { FiCalendar, FiClock, FiUser, FiInfo, FiTrash2, FiX, FiCheck, FiMail, FiPhone, FiMoreVertical, FiExternalLink, FiFilter, FiSearch, FiCheckCircle } from "react-icons/fi";

export default function AdminAppointments() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [dateFilter, setDateFilter] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedAppointments, setSelectedAppointments] = useState([]);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteAction, setDeleteAction] = useState(null);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const appointmentsPerPage = 10;
    const previousAppointmentsCountRef = useRef(0);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const res = await BackAxios.get("/api/admin/appointments");
            const newAppointments = res.data;

            // Check for new appointments and show notification
            if (previousAppointmentsCountRef.current > 0 && newAppointments.length > previousAppointmentsCountRef.current) {
                const newAppointmentsCount = newAppointments.length - previousAppointmentsCountRef.current;
                toast.success(`📅 ${newAppointmentsCount} new appointment${newAppointmentsCount > 1 ? 's' : ''} created!`, {
                    duration: 4000,
                    position: 'top-right'
                });
            }

            setAppointments(newAppointments);
            previousAppointmentsCountRef.current = newAppointments.length;
        } catch {
            toast.error('Failed to fetch appointments');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await BackAxios.patch(`/api/admin/appointments/${id}/status`, {
                status
            });
            toast.success(`Appointment status updated to ${status}`);
            fetchAppointments();
        } catch {
            toast.error('Failed to update appointment status');
        }
    };

    const deleteAppointment = async (id) => {
        try {
            await BackAxios.delete(`/api/admin/appointments/${id}`);
            toast.success('Appointment deleted successfully');
            fetchAppointments();
        } catch {
            toast.error('Failed to delete appointment');
        }
    };

    const bulkUpdateStatus = async (status) => {
        try {
            const promises = selectedAppointments.map(id =>
                BackAxios.patch(`/api/admin/appointments/${id}/status`, { status })
            );
            await Promise.all(promises);
            toast.success(`${selectedAppointments.length} appointments updated to ${status}`);
            setSelectedAppointments([]);
            fetchAppointments();
        } catch {
            toast.error('Failed to update appointments status');
        }
    };

    const bulkDelete = () => {
        setDeleteAction('bulk');
        setShowDeleteModal(true);
    };

    const openDetailsModal = (appointment) => {
        setSelectedAppointment(appointment);
        setShowDetailsModal(true);
    };

    const closeDetailsModal = () => {
        setShowDetailsModal(false);
        setSelectedAppointment(null);
    };

    const confirmDelete = async () => {
        try {
            if (deleteAction === 'bulk') {
                const promises = selectedAppointments.map(id =>
                    BackAxios.delete(`/api/admin/appointments/${id}`)
                );
                await Promise.all(promises);
                toast.success(`${selectedAppointments.length} appointments deleted successfully`);
                setSelectedAppointments([]);
            } else if (deleteAction === 'single' && selectedAppointments.length === 1) {
                await BackAxios.delete(`/api/admin/appointments/${selectedAppointments[0]}`);
                toast.success('Appointment deleted successfully');
                setSelectedAppointments([]);
            }
            setShowDeleteModal(false);
            setDeleteAction(null);
            fetchAppointments();
        } catch {
            toast.error('Failed to delete appointments');
        }
    };

    const filteredAppointments = appointments.filter(appointment => {
        const matchesSearch = appointment.user?.name?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDate = dateFilter ? appointment.date === dateFilter : true;
        return matchesSearch && matchesDate;
    });

    // Pagination
    const totalPages = Math.ceil(filteredAppointments.length / appointmentsPerPage);
    const startIndex = (currentPage - 1) * appointmentsPerPage;
    const paginatedAppointments = filteredAppointments.slice(startIndex, startIndex + appointmentsPerPage);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, dateFilter]);

    return (
        <div className="relative">
            {/* Removed LoadingOverlay to show consistent full table loading */}

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">Appointments</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Manage and track all medical appointments in one place.</p>
                </div>
                <div className="text-right bg-white dark:bg-[#1C1F26] px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 shadow-sm">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-500">{filteredAppointments.length}</div>
                    <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Appointments</div>
                </div>
            </div>

            {/* Search and Filters + Bulk Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="relative w-full sm:w-80">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search by client name..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                        />
                    </div>
                    <input
                        type="date"
                        value={dateFilter}
                        onChange={e => setDateFilter(e.target.value)}
                        className="block w-full sm:w-48 px-3 py-2 text-base border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 transition-colors"
                    />
                    {(searchTerm || dateFilter) && (
                        <button
                            onClick={() => {
                                setSearchTerm("");
                                setDateFilter("");
                            }}
                            className="bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 px-3 py-2 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 text-sm font-medium transition-colors"
                        >
                            Clear Filters
                        </button>
                    )}
                </div>

                {selectedAppointments.length > 0 && (
                    <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-lg border border-blue-100 dark:border-blue-800">
                        <div className="flex items-center gap-2 mr-2">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></div>
                            <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                                {selectedAppointments.length} selected
                            </span>
                        </div>
                        <div className="flex gap-1.5">
                            <button
                                onClick={() => bulkUpdateStatus('confirmed')}
                                className="bg-green-600 hover:bg-green-700 text-white border-transparent text-xs px-2.5 py-1.5 rounded-lg shadow-sm transition-all duration-200 flex items-center gap-1.5 font-bold"
                            >
                                <FiCheck size={14} /> Confirm
                            </button>
                            <button
                                onClick={() => bulkUpdateStatus('canceled')}
                                className="bg-red-600 hover:bg-red-700 text-white border-transparent text-xs px-2.5 py-1.5 rounded-lg shadow-sm transition-all duration-200 flex items-center gap-1.5 font-bold"
                            >
                                <FiX size={14} /> Cancel
                            </button>
                            <button
                                onClick={bulkDelete}
                                className="bg-gray-600 hover:bg-gray-700 text-white border-transparent text-xs px-2.5 py-1.5 rounded-lg shadow-sm transition-all duration-200 flex items-center gap-1.5 font-bold"
                            >
                                <FiTrash2 size={14} /> Delete
                            </button>
                            <button
                                onClick={() => setSelectedAppointments([])}
                                className="bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 px-3 py-1.5 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-bold transition-all duration-200 flex items-center"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Appointments Table */}
            <div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm">
                {loading ? (
                    <div className="p-20 text-center flex flex-col items-center justify-center">
                        <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                        <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Loading appointments list...</div>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-full divide-y divide-gray-200 dark:divide-gray-800/60">
                                <thead className="bg-gray-50/50 dark:bg-gray-800/30">
                                    <tr>
                                        <th scope="col" className="px-6 py-4 relative w-12">
                                            <input
                                                type="checkbox"
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setSelectedAppointments(paginatedAppointments.map(a => a.id));
                                                    } else {
                                                        setSelectedAppointments([]);
                                                    }
                                                }}
                                                checked={selectedAppointments.length === paginatedAppointments.length && paginatedAppointments.length > 0}
                                                className="absolute left-6 top-1/2 -mt-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:border-gray-700 dark:bg-gray-800 dark:checked:bg-blue-500"
                                            />
                                        </th>
                                        <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Client</th>
                                        <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                                        <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Time</th>
                                        <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Notes</th>
                                        <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                        <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]">
                                    {paginatedAppointments.map(appointment => (
                                        <tr key={appointment.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors">
                                            <td className="px-6 py-4 relative">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedAppointments.includes(appointment.id)}
                                                    onChange={(e) => {
                                                        if (e.target.checked) {
                                                            setSelectedAppointments([...selectedAppointments, appointment.id]);
                                                        } else {
                                                            setSelectedAppointments(selectedAppointments.filter(id => id !== appointment.id));
                                                        }
                                                    }}
                                                    className="absolute left-6 top-1/2 -mt-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:border-gray-700 dark:bg-gray-800 dark:checked:bg-blue-500"
                                                />
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-10 w-10 flex-shrink-0 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold border border-blue-200 dark:border-gray-600">
                                                        {appointment.user?.name?.charAt(0)?.toUpperCase() || '?'}
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{appointment.user?.name || 'Unknown'}</div>
                                                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{appointment.user?.email || 'No email'}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-gray-400">📅</span>
                                                    <div>
                                                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{new Date(appointment.date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</div>
                                                        <div className="text-xs text-gray-500 dark:text-gray-400">{appointment.date}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-gray-400">🕐</span>
                                                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{appointment.time ? appointment.time.substring(0, 5) : 'N/A'}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="max-w-[200px] truncate">
                                                    {appointment.notes ? (
                                                        <div
                                                            className="text-sm text-gray-600 dark:text-gray-400 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                                            onClick={() => openDetailsModal(appointment)}
                                                            title={appointment.notes}
                                                        >
                                                            {appointment.notes}
                                                        </div>
                                                    ) : (
                                                        <span className="text-gray-400 dark:text-gray-500 text-sm italic">No notes</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${appointment.status === "pending" ? "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800" :
                                                    appointment.status === "confirmed" ? "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800" :
                                                        appointment.status === "canceled" ? "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800" :
                                                            "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800"
                                                    }`}>
                                                    {appointment.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                                                <div className="flex justify-end items-center gap-2">
                                                    {/* Status Transitions */}
                                                    <div className="flex items-center bg-gray-50 dark:bg-gray-800/50 rounded-lg p-1 border border-gray-100 dark:border-gray-800">
                                                        {appointment.status === 'pending' && (
                                                            <>
                                                                <button
                                                                    onClick={() => updateStatus(appointment.id, 'confirmed')}
                                                                    className="p-1.5 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-md transition-all duration-200"
                                                                    title="Confirm Appointment"
                                                                >
                                                                    <FiCheck size={16} />
                                                                </button>
                                                                <button
                                                                    onClick={() => updateStatus(appointment.id, 'canceled')}
                                                                    className="p-1.5 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-md transition-all duration-200"
                                                                    title="Cancel Appointment"
                                                                >
                                                                    <FiX size={16} />
                                                                </button>
                                                            </>
                                                        )}
                                                        {appointment.status === 'confirmed' && (
                                                            <button
                                                                onClick={() => updateStatus(appointment.id, 'canceled')}
                                                                className="p-1.5 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-md transition-all duration-200"
                                                                title="Cancel Appointment"
                                                            >
                                                                <FiX size={16} />
                                                            </button>
                                                        )}
                                                        {appointment.status === 'canceled' && (
                                                            <button
                                                                onClick={() => updateStatus(appointment.id, 'confirmed')}
                                                                className="p-1.5 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-md transition-all duration-200"
                                                                title="Re-confirm Appointment"
                                                            >
                                                                <FiCheck size={16} />
                                                            </button>
                                                        )}
                                                    </div>

                                                    {/* Contact Options */}
                                                    <div className="flex items-center gap-1">
                                                        {appointment.user?.email && (
                                                            <a
                                                                href={`mailto:${appointment.user.email}?subject=Regarding Your Appointment on ${appointment.date}`}
                                                                className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 rounded-md transition-all duration-200"
                                                                title="Email Client"
                                                            >
                                                                <FiMail size={15} />
                                                            </a>
                                                        )}
                                                        {appointment.user?.phone && (
                                                            <a
                                                                href={`tel:${appointment.user.phone}`}
                                                                className="p-1.5 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/40 rounded-md transition-all duration-200"
                                                                title="Call Client"
                                                            >
                                                                <FiPhone size={15} />
                                                            </a>
                                                        )}
                                                    </div>

                                                    <div className="w-px h-6 bg-gray-200 dark:bg-gray-800 mx-1"></div>

                                                    {/* Primary Actions */}
                                                    <div className="flex items-center gap-1.5">
                                                        <button
                                                            onClick={() => openDetailsModal(appointment)}
                                                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white dark:bg-[#1C1F26] text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                                                        >
                                                            <FiExternalLink size={14} />
                                                            View
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                setSelectedAppointments([appointment.id]);
                                                                setDeleteAction('single');
                                                                setShowDeleteModal(true);
                                                            }}
                                                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-all duration-200"
                                                            title="Delete"
                                                        >
                                                            <FiTrash2 size={16} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {filteredAppointments.length === 0 && (
                            <div className="px-6 py-12 text-center">
                                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">📅</div>
                                <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">No appointments found</h3>
                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    {searchTerm || dateFilter ? "Try adjusting your filters or search terms." : "You have no appointments yet."}
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Appointment Details Modal */}
            <AnimatePresence>
                {showDetailsModal && selectedAppointment && (
                    <AppointmentDetailsModal
                        appointment={selectedAppointment}
                        closeModal={closeDetailsModal}
                        updateStatus={updateStatus}
                    />
                )}
            </AnimatePresence>


            {/* Delete Confirmation Modal */}
            <AnimatePresence>
                {showDeleteModal && (
                    <ConfirmDeleteModal
                        title={`Delete ${selectedAppointments.length > 1 ? selectedAppointments.length : ''} Appointment${selectedAppointments.length > 1 ? 's' : ''}`}
                        message={`Are you sure you want to delete ${selectedAppointments.length > 1 ? 'these appointments' : 'this appointment'}? This action cannot be undone.`}
                        onConfirm={confirmDelete}
                        closeModal={() => {
                            setShowDeleteModal(false);
                            setDeleteAction(null);
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-6">
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                        ← Previous
                    </button>

                    <div className="flex gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${currentPage === page
                                    ? 'bg-blue-600 text-white shadow-lg transform scale-110'
                                    : 'bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 hover:shadow-md hover:scale-105'
                                    }`}
                            >
                                {page}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                        Next →
                    </button>
                </div>
            )}
        </div>
    );
}
