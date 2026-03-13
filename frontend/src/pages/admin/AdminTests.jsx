import { useEffect, useState, useRef } from "react";
import BackAxios from "../../api/axios";
import toast from "react-hot-toast";
import LoadingOverlay from "../../components/common/LoadingOverlay";
import ConfirmDeleteModal from "../../components/admin/ConfirmDeleteModal";

export default function AdminTests(){

const [tests,setTests] = useState([]);
const [loading,setLoading] = useState(false);
const [searchTerm, setSearchTerm] = useState("");
const [dateFilter, setDateFilter] = useState("");
const [currentPage, setCurrentPage] = useState(1);
const [selectedTests, setSelectedTests] = useState([]);
const [showBulkActions, setShowBulkActions] = useState(false);
const [showDeleteModal, setShowDeleteModal] = useState(false);
const [deleteAction, setDeleteAction] = useState(null);
const testsPerPage = 10;
const previousTestsCountRef = useRef(0);

useEffect(()=>{
    const fetchTests = async ()=>{
        setLoading(true);
        try {
            const res = await BackAxios.get("/api/admin/tests");
            const newTests = res.data;
            
            // Check for new tests and show notification
            if (previousTestsCountRef.current > 0 && newTests.length > previousTestsCountRef.current) {
                const newTestsCount = newTests.length - previousTestsCountRef.current;
                toast.success(`🔔 ${newTestsCount} new test${newTestsCount > 1 ? 's' : ''} created!`, {
                    duration: 4000,
                    position: 'top-right'
                });
            }
            
            setTests(newTests);
            previousTestsCountRef.current = newTests.length;
        } catch (error) {
            toast.error('Failed to fetch tests');
        } finally {
            setLoading(false);
        }
    }
    fetchTests();
},[])

const fetchTests = async ()=>{
    setLoading(true);
    try {
        const res = await BackAxios.get("/api/admin/tests");
        const newTests = res.data;
        
        // Check for new tests and show notification
        if (previousTestsCountRef.current > 0 && newTests.length > previousTestsCountRef.current) {
            const newTestsCount = newTests.length - previousTestsCountRef.current;
            toast.success(`🔔 ${newTestsCount} new test${newTestsCount > 1 ? 's' : ''} created!`, {
                duration: 4000,
                position: 'top-right'
            });
        }
        
        setTests(newTests);
        previousTestsCountRef.current = newTests.length;
    } catch (error) {
        toast.error('Failed to fetch tests');
    } finally {
        setLoading(false);
    }
}

const updateStatus = async(id,status)=>{

try {
await BackAxios.patch(`/api/admin/tests/${id}/status`,{
status
});

toast.success(`Test status updated to ${status}`);
fetchTests();

} catch (error) {
toast.error('Failed to update test status');
}

}

const deleteTest = async(id)=>{

try {
await BackAxios.delete(`/api/admin/tests/${id}`);

toast.success('Test deleted successfully');
fetchTests();

} catch (error) {
toast.error('Failed to delete test');
}

}

const bulkUpdateStatus = async(status) => {
  try {
    const promises = selectedTests.map(id => 
      BackAxios.patch(`/api/admin/tests/${id}/status`, { status })
    );
    await Promise.all(promises);
    
    toast.success(`${selectedTests.length} tests updated to ${status}`);
    setSelectedTests([]);
    fetchTests();
  } catch (error) {
    toast.error('Failed to update tests status');
  }
};

const bulkDelete = () => {
  setDeleteAction('bulk');
  setShowDeleteModal(true);
};

const confirmDelete = async () => {
  try {
    if (deleteAction === 'bulk') {
      const promises = selectedTests.map(id => 
        BackAxios.delete(`/api/admin/tests/${id}`)
      );
      await Promise.all(promises);
      
      toast.success(`${selectedTests.length} tests deleted successfully`);
      setSelectedTests([]);
    }
    
    setShowDeleteModal(false);
    setDeleteAction(null);
    fetchTests();
  } catch (error) {
    toast.error('Failed to delete tests');
  }
};

const filteredTests = tests.filter(test => {
    const matchesSearch = test.user?.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = dateFilter ? test.date === dateFilter : true;
    return matchesSearch && matchesDate;
});

// Pagination
const totalPages = Math.ceil(filteredTests.length / testsPerPage);
const startIndex = (currentPage - 1) * testsPerPage;
const paginatedTests = filteredTests.slice(startIndex, startIndex + testsPerPage);

// Reset to page 1 when filters change
useEffect(() => {
    setCurrentPage(1);
}, [searchTerm, dateFilter]);

return(

<div className="relative">
{/* Removed LoadingOverlay to show consistent full table loading */}
      
{/* Header */}
<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
  <div>
    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">Tests</h1>
    <p className="text-sm text-gray-500 dark:text-gray-400">Manage and track all medical tests in one place.</p>
  </div>
  <div className="text-right bg-white dark:bg-[#1C1F26] px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 shadow-sm">
    <div className="text-2xl font-bold text-blue-600 dark:text-blue-500">{filteredTests.length}</div>
    <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Tests</div>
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

  {selectedTests.length > 0 && (
    <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-lg border border-blue-100 dark:border-blue-800">
      <div className="flex items-center gap-2 mr-2">
        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></div>
        <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">
          {selectedTests.length} selected
        </span>
      </div>
      <div className="flex gap-1.5">
        <button
          onClick={() => bulkUpdateStatus('confirmed')}
          className="bg-green-600 hover:bg-green-700 text-white border-transparent text-xs px-2.5 py-1 rounded shadow-sm transition-all duration-200 flex items-center gap-1.5 font-medium"
        >
          ✓ Confirm
        </button>
        <button
          onClick={() => bulkUpdateStatus('cancelled')}
          className="bg-red-600 hover:bg-red-700 text-white border-transparent text-xs px-2.5 py-1 rounded shadow-sm transition-all duration-200 flex items-center gap-1.5 font-medium"
        >
          ✕ Cancel
        </button>
        <button
          onClick={bulkDelete}
          className="bg-gray-600 hover:bg-gray-700 text-white border-transparent text-xs px-2.5 py-1 rounded shadow-sm transition-all duration-200 flex items-center gap-1.5 font-medium"
        >
          🗑 Delete
        </button>
        <button
          onClick={() => setSelectedTests([])}
          className="bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 px-2.5 py-1 rounded shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-medium transition-all duration-200 flex items-center"
        >
          Clear
        </button>
      </div>
    </div>
  )}
</div>
{/* Tests Table */}
<div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm">
  {loading ? (
    <div className="p-20 text-center flex flex-col items-center justify-center">
      <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
      <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Loading tests list...</div>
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
                      setSelectedTests(paginatedTests.map(t => t.id));
                    } else {
                      setSelectedTests([]);
                    }
                  }}
                  checked={selectedTests.length === paginatedTests.length && paginatedTests.length > 0}
                  className="absolute left-6 top-1/2 -mt-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:border-gray-700 dark:bg-gray-800 dark:checked:bg-blue-500"
                />
              </th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Client</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Time</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]">
            {paginatedTests.map(test=>(
            <tr key={test.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors">
              <td className="px-6 py-4 relative">
                <input
                  type="checkbox"
                  checked={selectedTests.includes(test.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedTests([...selectedTests, test.id]);
                    } else {
                      setSelectedTests(selectedTests.filter(id => id !== test.id));
                    }
                  }}
                  className="absolute left-6 top-1/2 -mt-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:border-gray-700 dark:bg-gray-800 dark:checked:bg-blue-500"
                />
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="h-10 w-10 flex-shrink-0 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold border border-blue-200 dark:border-gray-600">
                    {test.user?.name?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{test.user?.name || 'Unknown'}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{test.user?.email || 'No email'}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">📅</span>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{new Date(test.date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{test.date}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">🕐</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{test.time ? test.time.substring(0, 5) : 'N/A'}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800">
                  {test.type || 'General'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                  test.status === "pending" ? "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800":
                  test.status === "confirmed" ? "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800":
                  test.status === "cancelled" ? "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800":
                  "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800"
                }`}>
                  {test.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  {test.status === 'pending' && (
                    <>
                      <button onClick={()=>updateStatus(test.id,'confirmed')} className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/40 rounded transition-colors" title="Confirm Test">✓</button>
                      <button onClick={()=>updateStatus(test.id,'cancelled')} className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 rounded transition-colors" title="Cancel Test">✕</button>
                    </>
                  )}
                  {test.status === 'confirmed' && (
                    <button onClick={()=>updateStatus(test.id,'cancelled')} className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 rounded transition-colors" title="Cancel Test">✕</button>
                  )}
                  {test.status === 'cancelled' && (
                    <button onClick={()=>updateStatus(test.id,'confirmed')} className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/40 rounded transition-colors" title="Confirm Test">✓</button>
                  )}
                  <div className="w-px h-5 bg-gray-200 dark:bg-gray-700 mx-1 my-auto"></div>
                  <button onClick={()=>deleteTest(test.id)} className="p-1.5 text-gray-600 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-400 rounded transition-colors" title="Delete Test">🗑</button>
                </div>
              </td>
            </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTests.length === 0 && (
        <div className="px-6 py-12 text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🧪</div>
          <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">No tests found</h3>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            {searchTerm || dateFilter ? "Try adjusting your filters or search terms." : "You have no tests scheduled right now."}
          </p>
        </div>
      )}
    </>
  )}
</div>

{/* Delete Confirmation Modal */}
{showDeleteModal && (
  <ConfirmDeleteModal
    title={`Delete ${selectedTests.length > 1 ? selectedTests.length : ''} Test${selectedTests.length > 1 ? 's' : ''}`}
    message={`Are you sure you want to delete ${selectedTests.length > 1 ? 'these tests' : 'this test'}? This action cannot be undone.`}
    onConfirm={confirmDelete}
    closeModal={() => {
      setShowDeleteModal(false);
      setDeleteAction(null);
    }}
  />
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

)}