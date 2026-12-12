// src/context/RBACContext.jsx
import { createContext, useContext, useState } from 'react';

const RBACContext = createContext();

export const useRBAC = () => useContext(RBACContext);

// Define roles and their permissions
const ROLES = {
  ADMIN: {
    label: 'Administrator',
    canAccess: ['dashboard', 'users', 'settings'],
    canExport: true,
    canDelete: true,
    canEdit: true,
    canViewSensitive: true,
  },
  EDITOR: {
    label: 'Editor',
    canAccess: ['dashboard', 'users'],
    canExport: true,
    canDelete: false,
    canEdit: true,
    canViewSensitive: false,
  },
  USER: {
    label: 'Viewer',
    canAccess: ['dashboard'],
    canExport: false,
    canDelete: false,
    canEdit: false,
    canViewSensitive: false,
  },
};

export const RBACProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState('ADMIN');

  const permissions = ROLES[currentRole];

  // Helper function to check if current role can access a page
  const canAccessPage = (page) => permissions.canAccess.includes(page);

  // Helper function to check specific permissions
  const hasPermission = (permission) => permissions[permission] === true;

  return (
    <RBACContext.Provider value={{ 
      currentRole, 
      setCurrentRole, 
      permissions, 
      canAccessPage, 
      hasPermission,
      roles: ROLES 
    }}>
      {children}
    </RBACContext.Provider>
  );
};