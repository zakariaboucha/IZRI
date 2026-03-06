import { useEffect, useState } from "react";
import BackAxios from "../../api/axios";
import toast, { Toaster } from "react-hot-toast";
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <Toaster />
      
      {(loading || actionLoading) && <LoadingOverlay message={actionLoading ? "Updating users..." : "Loading..."} />}
       
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-1">Users Management</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Manage all users and their roles in one place</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">{totalUsers}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Users</div>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">{stats.total}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Users</div>
            </div>
            <div className="text-3xl text-gray-300 dark:text-gray-600">👥</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-green-200 dark:border-green-800 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-green-600">{stats.active}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active</div>
            </div>
            <div className="text-3xl text-green-300">✅</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-yellow-200 dark:border-yellow-800 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-yellow-600">{stats.inactive}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Inactive</div>
            </div>
            <div className="text-3xl text-yellow-300">⏸️</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-purple-200 dark:border-purple-800 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-purple-600">{stats.admins}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Admins</div>
              <div className="text-sm text-gray-600">Admins</div>
            </div>
            <div className="text-3xl text-purple-300">👑</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-blue-200 dark:border-blue-800 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-blue-600">{stats.clients}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Clients</div>
            </div>
            <div className="text-3xl text-blue-300 dark:text-blue-600">👤</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-xl shadow-md p-6 border border-indigo-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-indigo-700 dark:text-gray-100">{stats.newThisMonth}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">New This Month</div>
            </div>
            <div className="text-3xl text-indigo-300 dark:text-indigo-600">🆕</div>
          </div>
        </div>
      </div>

      {/* Search + Filter + Bulk Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="🔍 Search by ID, name, email..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 p-3 pl-10 rounded-lg w-80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all dark:bg-gray-700 dark:text-gray-100"
              />
              <div className="absolute left-3 top-3.5 text-gray-400 dark:text-gray-500">
                🔍
              </div>
            </div>
            <select
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
              className="border border-gray-300 dark:border-gray-600 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all dark:bg-gray-700 dark:text-gray-100"
            >
              <option value="">👥 All Roles</option>
              <option value="admin">👑 Admin</option>
              <option value="client">👤 Client</option>
            </select>
          </div>
          
          {/* Bulk Actions */}
          {selectedUsers.length > 0 && (
            <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 px-4 py-2 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                  {selectedUsers.length} selected
                </span>
              </div>
              <div className="flex gap-2">
                {getAvailableBulkActions().map((action, index) => (
                  <button
                    key={`${action.type}-${action.value}-${index}`}
                    onClick={() => handleBulkAction(action)}
                    className={`${action.color} text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200`}
                  >
                    {action.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    console.log('Clearing selection, current:', selectedUsers.length);
                    setSelectedUsers([]);
                    console.log('After clear, should be 0');
                  }}
                  className="bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-500 hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Clear Selection
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Users Table */}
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
                      checked={selectedUsers.length === paginatedUsers.length && paginatedUsers.length > 0}
                      onChange={toggleAllUsers}
                      className="rounded"
                    />
                  </th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">ID</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Name</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Email</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Role</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Status</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Joined</th>
                  <th className="p-3 text-left text-gray-700 dark:text-gray-300">Quick Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.map(user => (
                  <tr key={user.id} className="border-b border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={selectedUsers.includes(user.id)}
                        onChange={() => toggleUserSelection(user.id)}
                        className="rounded"
                      />
                    </td>
                    <td className="p-3 font-medium text-gray-900 dark:text-gray-100">#{user.id}</td>
                    <td className="p-3 font-medium text-gray-900 dark:text-gray-100">{user.name}</td>
                    <td className="p-3 text-gray-600 dark:text-gray-400">{user.email}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="p-3 text-sm text-gray-600 dark:text-gray-400">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        {/* Role Actions */}
                        {user.role === 'client' && (
                          <button
                            onClick={() => quickRoleChange(user.id, 'admin')}
                            className="bg-purple-500 text-white px-2 py-1 rounded text-xs hover:bg-purple-600 transition-colors"
                            title="Make Admin"
                          >
                            👑
                          </button>
                        )}
                        {user.role === 'admin' && (
                          <button
                            onClick={() => quickRoleChange(user.id, 'client')}
                            className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 transition-colors"
                            title="Make Client"
                          >
                            👤
                          </button>
                        )}
                        
                        {/* Status Actions */}
                        {user.status === 'inactive' && (
                          <button
                            onClick={() => quickStatusChange(user.id, 'active')}
                            className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600 transition-colors"
                            title="Activate User"
                          >
                            ✅
                          </button>
                        )}
                        {user.status === 'active' && (
                          <>
                            <button
                              onClick={() => quickStatusChange(user.id, 'inactive')}
                              className="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600 transition-colors"
                              title="Deactivate User"
                            >
                              ⏸️
                            </button>
                            <button
                              onClick={() => quickStatusChange(user.id, 'banned')}
                              className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 transition-colors"
                              title="Ban User"
                            >
                              🚫
                            </button>
                          </>
                        )}
                        {user.status === 'banned' && (
                          <button
                            onClick={() => quickStatusChange(user.id, 'active')}
                            className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600 transition-colors"
                            title="Unban User"
                          >
                            🔓
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {paginatedUsers.length === 0 && (
              <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                No users found.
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