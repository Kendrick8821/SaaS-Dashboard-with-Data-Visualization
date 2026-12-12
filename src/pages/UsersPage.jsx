// src/pages/UsersPage.jsx
import { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight, Trash2, MoreHorizontal, CheckSquare, Square } from 'lucide-react';
import { usersData } from '../data/usersData';
import { useToast } from '../context/ToastContext';
import { useRBAC } from '../context/RBACContext'; // Import RBAC hook for permission checks
import UserContextMenu from '../components/UserContextMenu'; 

const UsersPage = ({ isDark }) => {
  const { addToast } = useToast();
  const { hasPermission } = useRBAC(); // Get permission checker
  
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedIds, setSelectedIds] = useState(new Set());
  
  // State for context menu positioning and target user
  const [contextMenu, setContextMenu] = useState(null);
  
  // Local state to manage user data modifications (suspend/delete)
  const [localUsers, setLocalUsers] = useState(usersData);
  
  const itemsPerPage = 5;

  // Filter data based on search term
  const filteredUsers = useMemo(() => {
    return localUsers.filter(user => 
      !user.deleted && (
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm, localUsers]);

  // Sorting logic
  const sortedUsers = useMemo(() => {
    if (!sortConfig.key) return filteredUsers;
    
    return [...filteredUsers].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredUsers, sortConfig]);

  // Pagination logic
  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);
  const paginatedUsers = sortedUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handle column header click for sorting
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Bulk selection handlers
  const toggleSelectAll = () => {
    if (selectedIds.size === paginatedUsers.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedUsers.map(u => u.id)));
    }
  };

  const toggleSelectOne = (id) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  // Handle bulk delete action - Protected by canDelete permission
  const handleBulkDelete = () => {
    if (selectedIds.size === 0) return;
    
    setLocalUsers(prev => prev.map(user => 
      selectedIds.has(user.id) ? { ...user, deleted: true } : user
    ));
    
    addToast(`${selectedIds.size} users deleted successfully!`, 'success');
    setSelectedIds(new Set());
  };

  // Handle individual user updates from context menu
  const handleUpdateUser = (userId, updates) => {
    setLocalUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, ...updates } : user
    ));
  };

  // Open context menu at cursor position
  const openContextMenu = (e, user) => {
    e.preventDefault();
    setContextMenu({ user, x: e.clientX, y: e.clientY });
  };

  // Reset page when search term changes
  useState(() => { setCurrentPage(1); }, [searchTerm]);

  return (
    <div className="relative">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Team Members</h1>
        
        <div className="flex gap-3 w-full md:w-auto">
          {/* Bulk Action Button - Conditionally rendered based on canDelete permission */}
          {hasPermission('canDelete') && selectedIds.size > 0 && (
            <button 
              onClick={handleBulkDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-bold transition-colors animate-fade-in"
            >
              <Trash2 size={16} /> Delete ({selectedIds.size})
            </button>
          )}

          {/* Search Input */}
          <div className="relative flex-1 md:w-64">
            <Search size={18} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
            <input 
              type="text" 
              placeholder="Search users..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isDark 
                  ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' 
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 shadow-sm'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className={`rounded-xl border overflow-hidden ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className={`${isDark ? 'bg-gray-900/50 text-gray-400' : 'bg-gray-50 text-gray-500'}`}>
              <tr>
                {/* Checkbox Header - Only visible if canDelete or canEdit */}
                {(hasPermission('canDelete') || hasPermission('canEdit')) && (
                  <th className="px-6 py-4 w-12">
                    <button onClick={toggleSelectAll} className="focus:outline-none">
                      {selectedIds.size === paginatedUsers.length && paginatedUsers.length > 0 ? (
                        <CheckSquare size={18} className="text-blue-500" />
                      ) : (
                        <Square size={18} className={isDark ? 'text-gray-600' : 'text-gray-400'} />
                      )}
                    </button>
                  </th>
                )}
                
                {/* Sortable Headers */}
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-blue-500 transition-colors" onClick={() => handleSort('name')}>
                  Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-blue-500 transition-colors" onClick={() => handleSort('role')}>
                  Role {sortConfig.key === 'role' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-blue-500 transition-colors" onClick={() => handleSort('status')}>
                  Status {sortConfig.key === 'status' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium">Joined Date</th>
                
                {/* Action Column Header - Conditionally rendered */}
                {hasPermission('canEdit') && (
                  <th className="px-6 py-4 font-medium text-right">Action</th>
                )}
              </tr>
            </thead>
            
            <tbody className={`divide-y ${isDark ? 'divide-gray-700' : 'divide-gray-100'}`}>
              {paginatedUsers.length > 0 ? (
                paginatedUsers.map((user) => (
                  <tr 
                    key={user.id} 
                    onContextMenu={(e) => hasPermission('canEdit') && openContextMenu(e, user)}
                    className={`group ${isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'} transition-colors ${selectedIds.has(user.id) ? (isDark ? 'bg-blue-900/20' : 'bg-blue-50/50') : ''}`}
                  >
                    {/* Checkbox Cell - Conditionally rendered */}
                    {(hasPermission('canDelete') || hasPermission('canEdit')) && (
                      <td className="px-6 py-4">
                        <button onClick={() => toggleSelectOne(user.id)} className="focus:outline-none">
                          {selectedIds.has(user.id) ? (
                            <CheckSquare size={18} className="text-blue-500" />
                          ) : (
                            <Square size={18} className={isDark ? 'text-gray-600' : 'text-gray-400'} />
                          )}
                        </button>
                      </td>
                    )}
                    
                    <td className="px-6 py-4">
                      <div className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{user.name}</div>
                      <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{user.email}</div>
                    </td>
                    <td className={`px-6 py-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{user.role}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                        user.status === 'Inactive' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className={`px-6 py-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{user.joined}</td>
                    
                    {/* Action Cell - Conditionally rendered */}
                    {hasPermission('canEdit') && (
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={(e) => openContextMenu(e, user)}
                          className={`p-2 rounded-lg transition-colors ${isDark ? 'text-gray-500 hover:text-white hover:bg-gray-600' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-100'}`}
                        >
                          <MoreHorizontal size={16} />
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={hasPermission('canEdit') ? 6 : 5} className={`px-6 py-12 text-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    No users found matching "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className={`flex items-center justify-between px-6 py-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedUsers.length)} of {sortedUsers.length} results
            </p>
            
            <div className="flex gap-2">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg border transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  isDark ? 'border-gray-700 text-gray-400 hover:bg-gray-800' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <ChevronLeft size={16} />
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === page 
                      ? 'bg-blue-600 text-white' 
                      : (isDark ? 'text-gray-400 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100')
                  }`}
                >
                  {page}
                </button>
              ))}

              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg border transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  isDark ? 'border-gray-700 text-gray-400 hover:bg-gray-800' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Context Menu Component - Only renders if canEdit permission exists */}
      {contextMenu && hasPermission('canEdit') && (
        <UserContextMenu 
          user={contextMenu.user} 
          position={{ x: contextMenu.x, y: contextMenu.y }} 
          onClose={() => setContextMenu(null)} 
          isDark={isDark}
          onUpdateUser={handleUpdateUser}
        />
      )}
    </div>
  );
};

export default UsersPage;