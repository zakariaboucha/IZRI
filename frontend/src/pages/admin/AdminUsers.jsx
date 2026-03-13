import { useEffect, useState } from "react";
import BackAxios from "../../api/axios";
import toast from "react-hot-toast";
import LoadingOverlay from "../../components/common/LoadingOverlay";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    admins: 0,
    clients: 0,
    active: 0,
    inactive: 0,
    newThisMonth: 0
  });
  const usersPerPage = 10;

  // Quick role change function
  const quickRoleChange = async (userId, newRole) => {
    setActionLoading(true);
    try {
      await BackAxios.patch(`/api/admin/users/${userId}/role`, { role: newRole });
      toast.success(`User ${userId} role updated to ${newRole}!`);
      fetchUsers();
    } catch {
      toast.error("Failed to update role");
    } finally {
      setActionLoading(false);
    }
  };

  // Quick status change function
  const quickStatusChange = async (userId, newStatus) => {
    setActionLoading(true);
    try {
      await BackAxios.patch(`/api/admin/users/${userId}/status`, { status: newStatus });
      toast.success(`User ${userId} status updated to ${newStatus}!`);
      fetchUsers();
    } catch {
      toast.error("Failed to update status");
    } finally {
      setActionLoading(false);
    }
  };

  // Bulk role change
  const bulkRoleChange = async (newRole) => {
    if (selectedUsers.length === 0) {
      toast.error("No users selected");
      return;
    }
    
    setActionLoading(true);
    try {
      const promises = selectedUsers.map(userId => 
        BackAxios.patch(`/api/admin/users/${userId}/role`, { role: newRole })
      );
      await Promise.all(promises);
      toast.success(`${selectedUsers.length} users updated to ${newRole}!`);
      setSelectedUsers([]);
      fetchUsers();
    } catch {
      toast.error("Failed to update users");
    } finally {
      setActionLoading(false);
    }
  };

  // Bulk status change
  const bulkStatusChange = async (newStatus) => {
    if (selectedUsers.length === 0) {
      toast.error("No users selected");
      return;
    }
    
    setActionLoading(true);
    try {
      const promises = selectedUsers.map(userId => 
        BackAxios.patch(`/api/admin/users/${userId}/status`, { status: newStatus })
      );
      await Promise.all(promises);
      toast.success(`${selectedUsers.length} users updated to ${newStatus}!`);
      setSelectedUsers([]);
      fetchUsers();
    } catch {
      toast.error("Failed to update users");
    } finally {
      setActionLoading(false);
    }
  };

  // Toggle user selection
  const toggleUserSelection = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  // Toggle all users
  const toggleAllUsers = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(user => user.id));
    }
  };

  // Get available bulk actions based on selected users
  const getAvailableBulkActions = () => {
    if (selectedUsers.length === 0) return [];
    
    const actions = [];
    
    // Role actions
    actions.push({ type: 'role', value: 'admin', label: '👑 Make Admin', color: 'bg-purple-600 hover:bg-purple-700' });
    actions.push({ type: 'role', value: 'client', label: '👤 Make Client', color: 'bg-blue-600 hover:bg-blue-700' });
    
    // Status actions
    actions.push({ type: 'status', value: 'active', label: '✅ Activate All', color: 'bg-green-600 hover:bg-green-700' });
    actions.push({ type: 'status', value: 'inactive', label: '⏸️ Deactivate All', color: 'bg-yellow-600 hover:bg-yellow-700' });
    actions.push({ type: 'status', value: 'banned', label: '🚫 Ban All', color: 'bg-red-600 hover:bg-red-700' });
    
    return actions;
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await BackAxios.get("/api/admin/users");
      console.log('Users API Response:', res.data);
      const usersData = res.data.users || [];
      console.log('Users data:', usersData);
      setUsers(usersData);
      setTotalUsers(usersData.length);
      
      // Calculate stats
      const currentMonth = new Date().getMonth();
      const currentYear = new Date().getFullYear();
      
      const newStats = {
        total: usersData.length,
        admins: usersData.filter(u => u.role === 'admin').length,
        clients: usersData.filter(u => u.role === 'client').length,
        active: usersData.filter(u => u.status === 'active').length,
        inactive: usersData.filter(u => u.status === 'inactive').length,
        newThisMonth: usersData.filter(u => {
          const createdDate = new Date(u.created_at);
          return createdDate.getMonth() === currentMonth && createdDate.getFullYear() === currentYear;
        }).length
      };
      console.log('Users Stats:', newStats);
      setStats(newStats);
    } catch (err) {
      console.error('Fetch users error:', err);
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(u => {
    const matchesRole = roleFilter ? u.role === roleFilter : true;
    const matchesSearch =
      u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.id.toString().includes(searchTerm);
    
    return matchesRole && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + usersPerPage);

  const getRoleColor = (role) => {
    const colors = {
      admin: 'bg-purple-100 text-purple-800',
      client: 'bg-blue-100 text-blue-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-yellow-100 text-yellow-800',
      banned: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const handleBulkAction = (action) => {
    if (action.type === 'role') {
      bulkRoleChange(action.value);
    } else if (action.type === 'status') {
      bulkStatusChange(action.value);
    }
  };

  return (
    <div className="relative">
      
      {actionLoading && (
        <LoadingOverlay message="Updating users..." />
      )}
      {/* Syncing loader removed to show consistent full table loading */}
       
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">Users</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage all users and their roles in one place.</p>
        </div>
        <div className="text-right bg-white dark:bg-[#1C1F26] px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 shadow-sm">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-500">{totalUsers}</div>
          <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Users</div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {[
          { label: 'Total', value: stats.total, icon: '👥', color: 'text-gray-900 dark:text-gray-100', border: 'border-gray-200 dark:border-gray-800' },
          { label: 'Active', value: stats.active, icon: '✅', color: 'text-green-600 dark:text-green-500', border: 'border-green-200 dark:border-green-900/50' },
          { label: 'Inactive', value: stats.inactive, icon: '⏸️', color: 'text-yellow-600 dark:text-yellow-500', border: 'border-yellow-200 dark:border-yellow-900/50' },
          { label: 'Admins', value: stats.admins, icon: '👑', color: 'text-purple-600 dark:text-purple-500', border: 'border-purple-200 dark:border-purple-900/50' },
          { label: 'Clients', value: stats.clients, icon: '👤', color: 'text-blue-600 dark:text-blue-500', border: 'border-blue-200 dark:border-blue-900/50' },
          { label: 'New', value: stats.newThisMonth, icon: '🆕', color: 'text-indigo-600 dark:text-indigo-400', border: 'border-indigo-200 dark:border-indigo-900/50' },
        ].map((stat, idx) => (
          <div key={idx} className={`bg-white dark:bg-[#1C1F26] rounded-xl shadow-sm border ${stat.border} p-5 flex flex-col justify-between transition-all hover:shadow-md hover:border-blue-300 dark:hover:border-blue-800`}>
            <div className="flex justify-between items-start mb-2">
              <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.label}</div>
              <div className="text-lg opacity-80">{stat.icon}</div>
            </div>
            <div className={`text-2xl font-bold tracking-tight ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Search + Filter + Bulk Actions */}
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
              placeholder="Search ID, name, email..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
            />
          </div>
          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value)}
            className="block w-full sm:w-48 pl-3 pr-10 py-2 text-base border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 transition-colors"
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="client">Client</option>
          </select>
        </div>
          
        {/* Bulk Actions */}
        {selectedUsers.length > 0 && (
          <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-lg border border-blue-100 dark:border-blue-800">
            <div className="flex items-center gap-2 mr-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                {selectedUsers.length} selected
              </span>
            </div>
            <div className="flex gap-1.5">
              {getAvailableBulkActions().map((action, index) => (
                <button
                  key={`${action.type}-${action.value}-${index}`}
                  onClick={() => handleBulkAction(action)}
                  className={`${action.color.split(' ')[0]} bg-white dark:bg-[#1C1F26] border text-xs px-2.5 py-1 rounded shadow-sm hover:shadow dark:text-gray-200 transition-all duration-200 flex items-center gap-1.5 font-medium`}
                >
                  <span className="opacity-70">{action.label.charAt(0)}</span>
                  {action.label.substring(2)}
                </button>
              ))}
              <button
                onClick={() => setSelectedUsers([])}
                className="bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 px-2.5 py-1 rounded shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-medium transition-all duration-200 flex items-center"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-20 text-center flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Loading users list...</div>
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
                        checked={selectedUsers.length === paginatedUsers.length && paginatedUsers.length > 0}
                        onChange={toggleAllUsers}
                        className="absolute left-6 top-1/2 -mt-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:border-gray-700 dark:bg-gray-800 dark:checked:bg-blue-500"
                      />
                    </th>
                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Role</th>
                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Joined</th>
                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]">
                  {paginatedUsers.map(user => (
                    <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors">
                      <td className="px-6 py-4 relative">
                        <input
                          type="checkbox"
                          checked={selectedUsers.includes(user.id)}
                          onChange={() => toggleUserSelection(user.id)}
                          className="absolute left-6 top-1/2 -mt-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:border-gray-700 dark:bg-gray-800 dark:checked:bg-blue-500"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold border border-blue-200 dark:border-gray-600">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{user.name}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{user.email} <span className="opacity-50 mx-1">•</span> ID: #{user.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getRoleColor(user.role).replace('text-', 'text-').replace('bg-', 'bg-opacity-20 bg-').replace('bg-', 'border-').replace(/-\d{3}/, '-200')}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(user.status).replace('text-', 'text-').replace('bg-', 'bg-opacity-20 bg-').replace('bg-', 'border-').replace(/-\d{3}/, '-200')}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                        <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          {user.role === 'client' && (
                            <button onClick={() => quickRoleChange(user.id, 'admin')} className="p-1.5 text-purple-600 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/40 rounded transition-colors" title="Make Admin">👑</button>
                          )}
                          {user.role === 'admin' && (
                            <button onClick={() => quickRoleChange(user.id, 'client')} className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 rounded transition-colors" title="Make Client">👤</button>
                          )}
                          
                          <div className="w-px h-5 bg-gray-200 dark:bg-gray-700 mx-1 my-auto"></div>
                          
                          {user.status === 'inactive' && (
                            <button onClick={() => quickStatusChange(user.id, 'active')} className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/40 rounded transition-colors" title="Activate User">✅</button>
                          )}
                          {user.status === 'active' && (
                            <>
                              <button onClick={() => quickStatusChange(user.id, 'inactive')} className="p-1.5 text-yellow-600 bg-yellow-50 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:hover:bg-yellow-900/40 rounded transition-colors" title="Deactivate User">⏸️</button>
                              <button onClick={() => quickStatusChange(user.id, 'banned')} className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 rounded transition-colors" title="Ban User">🚫</button>
                            </>
                          )}
                          {user.status === 'banned' && (
                            <button onClick={() => quickStatusChange(user.id, 'active')} className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/40 rounded transition-colors" title="Unban User">🔓</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {paginatedUsers.length === 0 && (
              <div className="px-6 py-12 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">👥</div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">No users found</h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Try adjusting your filters or search terms.</p>
              </div>
            )}
          </>
        )}
      </div>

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
  );
}