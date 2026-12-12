// src/components/UserContextMenu.jsx
import { useState, useEffect, useRef } from 'react';
import { Pencil, Ban, Key, History, Trash2, X, Eye } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const UserContextMenu = ({ user, position, onClose, isDark, onUpdateUser }) => {
  const { addToast } = useToast();
  const menuRef = useRef(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  // Prevent context menu default behavior
  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault();
    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  const handleAction = (action) => {
    switch (action) {
      case 'edit':
        addToast(`Opening edit form for ${user.name}...`, 'info');
        // TODO: Open edit modal
        break;
      case 'suspend':
        const newStatus = user.status === 'Active' ? 'Inactive' : 'Active';
        onUpdateUser(user.id, { status: newStatus });
        addToast(`${user.name} ${newStatus === 'Active' ? 'activated' : 'suspended'} successfully!`, 'success');
        break;
      case 'reset-password':
        addToast(`Password reset link sent to ${user.email}`, 'success');
        break;
      case 'view-log':
        addToast(`Loading activity log for ${user.name}...`, 'info');
        // TODO: Open activity log modal
        break;
      case 'delete':
        setShowDeleteConfirm(true);
        break;
      default:
        break;
    }
    if (action !== 'delete') onClose();
  };

  const confirmDelete = () => {
    onUpdateUser(user.id, { deleted: true });
    addToast(`${user.name} has been deleted permanently.`, 'error');
    onClose();
  };

  if (!position) return null;

  const menuItems = [
    { id: 'edit', label: 'Edit User', icon: Pencil, color: 'text-blue-500' },
    { id: 'suspend', label: user.status === 'Active' ? 'Suspend Account' : 'Activate Account', icon: Ban, color: user.status === 'Active' ? 'text-yellow-500' : 'text-green-500' },
    { id: 'reset-password', label: 'Reset Password', icon: Key, color: 'text-purple-500' },
    { id: 'view-log', label: 'View Activity Log', icon: History, color: 'text-gray-500' },
    { id: 'delete', label: 'Delete User', icon: Trash2, color: 'text-red-500', danger: true },
  ];

  return (
    <>
      {/* Backdrop overlay */}
      <div className="fixed inset-0 z-[9998]" onClick={onClose}></div>
      
      {/* Context Menu */}
      <div 
        ref={menuRef}
        className={`fixed z-[9999] w-56 rounded-xl shadow-2xl border overflow-hidden animate-fade-in ${
          isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}
        style={{ 
          left: `${Math.min(position.x, window.innerWidth - 240)}px`, 
          top: `${Math.min(position.y, window.innerHeight - 300)}px` 
        }}
      >
        {/* User Info Header */}
        <div className={`p-3 border-b ${isDark ? 'border-gray-700 bg-gray-900/50' : 'border-gray-100 bg-gray-50'}`}>
          <p className={`text-sm font-bold truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>{user.name}</p>
          <p className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{user.email}</p>
        </div>

        {/* Menu Items */}
        <div className="py-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleAction(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left ${
                  item.danger 
                    ? (isDark ? 'text-red-400 hover:bg-red-900/20' : 'text-red-600 hover:bg-red-50')
                    : (isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50')
                }`}
              >
                <Icon size={16} className={item.color} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeleteConfirm(false)}></div>
          <div className={`relative w-full max-w-sm rounded-2xl shadow-2xl border p-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-full bg-red-500/10">
                <Trash2 size={20} className="text-red-500" />
              </div>
              <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Delete User?</h3>
            </div>
            <p className={`text-sm mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Are you sure you want to delete <strong>{user.name}</strong>? This action cannot be undone and all their data will be permanently removed.
            </p>
            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => setShowDeleteConfirm(false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="px-4 py-2 rounded-lg text-sm font-bold bg-red-600 text-white hover:bg-red-700 transition-colors"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserContextMenu;