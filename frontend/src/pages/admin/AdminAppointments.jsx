import { useEffect, useState, useRef } from "react";
import BackAxios from "../../api/axios";
import toast, { Toaster } from "react-hot-toast";
import LoadingOverlay from "../../components/common/LoadingOverlay";

export default function AdminAppointments(){

const [appointments,setAppointments] = useState([]);
const [loading,setLoading] = useState(false);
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

useEffect(()=>{
    const fetchAppointments = async ()=>{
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
    }
    fetchAppointments();
},[])

const fetchAppointments = async ()=>{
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
}

const updateStatus = async(id,status)=>{
try {
await BackAxios.patch(`/api/admin/appointments/${id}/status`,{
status
});

toast.success(`Appointment status updated to ${status}`);
fetchAppointments();

} catch {
    toast.error('Failed to update appointment status');
}
}

const deleteAppointment = async(id)=>{

try {
await BackAxios.delete(`/api/admin/appointments/${id}`);

toast.success('Appointment deleted successfully');
fetchAppointments();

} catch {
    toast.error('Failed to delete appointment');
}

}

const bulkUpdateStatus = async(status) => {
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

return(

<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
<Toaster />
{(loading) && <LoadingOverlay message="Loading appointments..." />}
      
{/* Header */}
<div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
  <div className="flex justify-between items-center">
    <div>
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-1">Appointments Management</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400">Manage and track all medical appointments in one place</p>
    </div>
    <div className="text-right">
      <div className="text-2xl font-bold text-blue-600">{filteredAppointments.length}</div>
      <div className="text-sm text-gray-600 dark:text-gray-400">Total Appointments</div>
    </div>
  </div>
</div>

{/* Search and Filters */}
<div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
  <div className="flex flex-wrap justify-between items-center gap-4">
    <div className="flex flex-wrap gap-3">
      <div className="relative">
        <input
          type="text"
          placeholder="🔍 Search by client name..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="border border-gray-300 dark:border-gray-600 p-3 pl-10 rounded-lg w-80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all dark:bg-gray-700 dark:text-gray-100"
        />
        <div className="absolute left-3 top-3.5 text-gray-400 dark:text-gray-500">
          🔍
        </div>
      </div>
      <input
        type="date"
        value={dateFilter}
        onChange={e => setDateFilter(e.target.value)}
        className="border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all dark:bg-gray-700 dark:text-gray-100"
      />
      {(searchTerm || dateFilter) && (
        <button
          onClick={() => {
            setSearchTerm("");
            setDateFilter("");
          }}
          className="bg-gray-400 text-white px-4 py-3 rounded-lg hover:bg-gray-500 transition-colors"
        >
          Clear Filters
        </button>
      )}
    </div>
  </div>
</div>

{selectedAppointments.length > 0 && (
        <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 p-4 mb-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="text-sm text-blue-800 dark:text-blue-200">
              {selectedAppointments.length} appointment{selectedAppointments.length > 1 ? 's' : ''} selected
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => bulkUpdateStatus('confirmed')}
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
              >
                ✓ Confirm All
              </button>
              <button
                onClick={() => bulkUpdateStatus('canceled')}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                ✕ Cancel All
              </button>
              <button
                onClick={bulkDelete}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                🗑 Delete All
              </button>
              <button
                onClick={() => setSelectedAppointments([])}
                className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition-colors"
              >
                Clear Selection
              </button>
            </div>
          </div>
        </div>
      )}

{/* Appointments Table */}
<div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
  {loading ? (
    <div className="p-8 text-center text-gray-500 dark:text-gray-400">Loading...</div>
  ) : (
    <>
      <table className="w-full">
        <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
          <tr>
            <th className="p-3 text-left text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedAppointments(paginatedAppointments.map(a => a.id));
                  } else {
                    setSelectedAppointments([]);
                  }
                }}
                className="rounded border-gray-300 dark:border-gray-600"
              />
            </th>
            <th className="p-3 text-left text-gray-700 dark:text-gray-300">Client</th>
            <th className="p-3 text-left text-gray-700 dark:text-gray-300">Date</th>
            <th className="p-3 text-left text-gray-700 dark:text-gray-300">Time</th>
            <th className="p-3 text-left text-gray-700 dark:text-gray-300">Notes</th>
            <th className="p-3 text-left text-gray-700 dark:text-gray-300">Status</th>
            <th className="p-3 text-left text-gray-700 dark:text-gray-300">Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedAppointments.map(appointment=>(
          <tr key={appointment.id} className="border-b border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">
            <td className="p-3 text-gray-900 dark:text-gray-100">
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
                className="rounded border-gray-300 dark:border-gray-600"
              />
            </td>
            <td className="p-3 text-gray-900 dark:text-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 text-xs font-bold">
                    {appointment.user?.name?.charAt(0)?.toUpperCase() || '?'}
                  </span>
                </div>
                <div>
                  <div className="font-medium">{appointment.user?.name || 'Unknown'}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{appointment.user?.email || 'No email'}</div>
                </div>
              </div>
            </td>
            <td className="p-3 text-gray-900 dark:text-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-gray-400">📅</span>
                <div>
                  <div className="font-medium">{new Date(appointment.date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{appointment.date}</div>
                </div>
              </div>
            </td>
            <td className="p-3 text-gray-900 dark:text-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-gray-400">🕐</span>
                <span className="font-medium">{appointment.time ? appointment.time.substring(0, 5) : 'N/A'}</span>
              </div>
            </td>
            <td className="p-3 text-gray-900 dark:text-gray-100">
              <div className="max-w-xs">
                {appointment.notes ? (
                  <div 
                    className="text-sm text-gray-600 dark:text-gray-400 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors" 
                    onClick={() => openDetailsModal(appointment)}
                    title="Click to view details"
                  >
                    {appointment.notes.length > 30 ? appointment.notes.substring(0, 30) + '...' : appointment.notes}
                  </div>
                ) : (
                  <span className="text-gray-400 dark:text-gray-500 text-sm">No notes</span>
                )}
              </div>
            </td>
            <td className="p-3">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                appointment.status === "pending" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200":
                appointment.status === "confirmed" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200":
                appointment.status === "canceled" ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200":
                "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
              }`}>
                {appointment.status}
              </span>
            </td>
            <td className="p-3">
              <div className="flex gap-1">
                {appointment.status === 'pending' && (
                  <>
                    <button
                      onClick={()=>updateStatus(appointment.id,'confirmed')}
                      className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600 transition-colors"
                      title="Confirm Appointment"
                    >
                      ✓
                    </button>
                    <button
                      onClick={()=>updateStatus(appointment.id,'canceled')}
                      className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 transition-colors"
                      title="Cancel Appointment"
                    >
                      ✕
                    </button>
                  </>
                )}

                {appointment.status === 'confirmed' && (
                  <button
                    onClick={()=>updateStatus(appointment.id,'canceled')}
                    className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 transition-colors"
                    title="Cancel Appointment"
                  >
                    ✕
                  </button>
                )}

                {appointment.status === 'canceled' && (
                  <button
                    onClick={()=>updateStatus(appointment.id,'confirmed')}
                    className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600 transition-colors"
                    title="Confirm Appointment"
                  >
                    ✓
                  </button>
                )}

                <button
                  onClick={()=>deleteAppointment(appointment.id)}
                  className="bg-gray-500 text-white px-2 py-1 rounded text-xs hover:bg-gray-600 transition-colors"
                  title="Delete Appointment"
                >
                  🗑
                </button>
              </div>
            </td>
          </tr>
          ))}
        </tbody>
      </table>

      {filteredAppointments.length === 0 && (
        <div className="p-8 text-center text-gray-500 dark:text-gray-400">
          {searchTerm || dateFilter ? "No appointments found matching your criteria." : "No appointments available."}
        </div>
      )}
    </>
  )}
</div>

{/* Appointment Details Modal */}
{showDetailsModal && selectedAppointment && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
      <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full mx-auto mb-4">
        <span className="text-blue-600 dark:text-blue-400 text-xl">📅</span>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white text-center mb-4">
        Appointment Details
      </h3>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Client:</span>
          <span className="text-sm text-gray-900 dark:text-white">
            {selectedAppointment.user?.name || 'Unknown'}
          </span>
        </div>
        
        <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Date:</span>
          <span className="text-sm text-gray-900 dark:text-white">
            {selectedAppointment.date}
          </span>
        </div>
        
        <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Time:</span>
          <span className="text-sm text-gray-900 dark:text-white">
            {selectedAppointment.time ? selectedAppointment.time.substring(0, 5) : 'N/A'}
          </span>
        </div>
        
        <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Status:</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            selectedAppointment.status === "pending" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200":
            selectedAppointment.status === "confirmed" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200":
            selectedAppointment.status === "canceled" ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200":
            "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
          }`}>
            {selectedAppointment.status}
          </span>
        </div>
        
        <div className="py-2">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400 block mb-2">Notes:</span>
          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
            <p className="text-sm text-gray-900 dark:text-white">
              {selectedAppointment.notes || 'No notes available'}
            </p>
          </div>
        </div>
        
        <div className="flex justify-between items-center py-2">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Created:</span>
          <span className="text-sm text-gray-900 dark:text-white">
            {new Date(selectedAppointment.created_at).toLocaleString()}
          </span>
        </div>
      </div>
      
      <div className="flex gap-3 justify-center">
        <button
          onClick={closeDetailsModal}
          className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}

{/* Delete Confirmation Modal */}
{showDeleteModal && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
      <div className="flex items-center justify-center w-12 h-12 bg-red-100 dark:bg-red-900 rounded-full mx-auto mb-4">
        <span className="text-red-600 dark:text-red-400 text-xl">🗑</span>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white text-center mb-2">
        Confirm Deletion
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
        Are you sure you want to delete {selectedAppointments.length} appointment{selectedAppointments.length > 1 ? 's' : ''}? This action cannot be undone.
      </p>
      <div className="flex gap-3 justify-center">
        <button
          onClick={() => {
            setShowDeleteModal(false);
            setDeleteAction(null);
          }}
          className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={confirmDelete}
          className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Delete {selectedAppointments.length} Appointment{selectedAppointments.length > 1 ? 's' : ''}
        </button>
      </div>
    </div>
  </div>
)}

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
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            currentPage === page 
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

)
}
