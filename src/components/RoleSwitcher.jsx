// src/components/RoleSwitcher.jsx
import { Shield, User, Pencil } from 'lucide-react';
import { useRBAC } from '../context/RBACContext';

const RoleSwitcher = ({ isDark }) => {
  const { currentRole, setCurrentRole, roles } = useRBAC();

  const roleOptions = [
    { value: 'ADMIN', label: 'Admin', icon: Shield, color: 'text-red-500' },
    { value: 'EDITOR', label: 'Editor', icon: Pencil, color: 'text-blue-500' },
    { value: 'USER', label: 'Viewer', icon: User, color: 'text-gray-500' },
  ];

  return (
    <div className={`flex items-center gap-2 p-2 rounded-lg border ${isDark ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-white'}`}>
      <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Role:</span>
      
      <div className="flex gap-1">
        {roleOptions.map((role) => {
          const Icon = role.icon;
          const isActive = currentRole === role.value;
          
          return (
            <button
              key={role.value}
              onClick={() => setCurrentRole(role.value)}
              className={`p-1.5 rounded-md transition-all ${
                isActive 
                  ? `${isDark ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'} ring-2 ring-blue-500` 
                  : `${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`
              }`}
              title={roles[role.value].label}
            >
              <Icon size={16} className={isActive ? role.color : ''} />
            </button>
          );
        })}
      </div>
      
      <span className={`text-xs font-medium ml-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
        {roles[currentRole].label}
      </span>
    </div>
  );
};

export default RoleSwitcher;