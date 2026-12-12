// src/components/Sidebar.jsx
import { LayoutDashboard, Users, Settings, LogOut, HardDrive, Plus, Folder, Zap, Command } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useRBAC } from '../context/RBACContext'; 
import { useUser } from '../context/UserContext'; // 1. IMPORT USER CONTEXT

const Sidebar = ({ isDark }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get permission checker from RBAC context
  const { canAccessPage } = useRBAC();
  
  // 2. AMBIL DATA AVATAR DARI GLOBAL STATE
  const { userAvatar } = useUser();

  // Helper to determine active link styling for main nav
  const isActive = (path) => location.pathname === path;

  const linkClass = (path) => `
    flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm font-medium
    ${isActive(path) 
      ? 'bg-blue-600 text-white shadow-md' 
      : isDark ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
  `;

  // Handler for Project Navigation
  const handleProjectClick = (projectName) => {
    const slug = projectName.toLowerCase().replace(/\s+/g, '-');
    navigate(`/projects/${slug}`);
  };

  // Handler for Quick Actions Navigation
  const handleQuickAction = (actionName) => {
    if (actionName === 'Create New Report') {
      navigate('/actions/new-report');
    } else if (actionName === 'Invite Member') {
      navigate('/actions/invite-member');
    }
  };

  const projects = ['Website Redesign', 'Mobile App Q3', 'Marketing Campaign'];
  const projectColors = ['text-yellow-500', 'text-purple-500', 'text-pink-500'];

  return (
    <aside className={`w-64 min-h-screen flex flex-col border-r transition-colors ${
      isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
    }`}>
      
      {/* Logo & Branding */}
      <div className="p-4 pb-2">
        <div className="flex items-center gap-2 mb-4 px-1">
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
            <LayoutDashboard size={18} className="text-white" />
          </div>
          <h2 className={`text-lg font-black tracking-tight truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>DashboardMe</h2>
        </div>
      </div>

      {/* Scrollable Navigation Area */}
      <div className="flex-1 overflow-y-auto px-3 space-y-6 custom-scrollbar">
        
        {/* Main Navigation - Conditionally rendered based on permissions */}
        <nav className="space-y-1">
          <p className={`px-3 text-xs font-bold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Overview</p>
          
          {canAccessPage('dashboard') && (
            <Link to="/" className={linkClass('/')}>
              <LayoutDashboard size={18} /> Dashboard
            </Link>
          )}
          
          {canAccessPage('users') && (
            <Link to="/users" className={linkClass('/users')}>
              <Users size={18} /> Team Members
            </Link>
          )}
          
          {canAccessPage('settings') && (
            <Link to="/settings" className={linkClass('/settings')}>
              <Settings size={18} /> Settings
            </Link>
          )}
        </nav>

        {/* Projects Section - NOW NAVIGABLE */}
        <nav className="space-y-1">
          <div className="flex items-center justify-between px-3 mb-2">
            <p className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Projects</p>
            <button 
              onClick={() => handleQuickAction('New Project')}
              className={`p-1 rounded hover:bg-gray-700/20 ${isDark ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-gray-900'}`} 
              title="Create New Project"
            >
              <Plus size={14} />
            </button>
          </div>
          
          {projects.map((project, i) => (
            <button
              key={i} 
              onClick={() => handleProjectClick(project)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all text-left group ${
                isDark ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Folder size={16} className={projectColors[i]} />
              <span className="truncate">{project}</span>
            </button>
          ))}
        </nav>

        {/* Quick Actions Widget - NOW NAVIGABLE */}
        <div className={`p-3 rounded-xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-gray-50 border-gray-100'}`}>
          <p className={`text-xs font-bold mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Quick Actions</p>
          <div className="space-y-2">
            <button 
              onClick={() => handleQuickAction('Create New Report')}
              className={`w-full flex items-center gap-2 text-xs px-2 py-1.5 rounded-md transition-colors ${
                isDark ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-600 hover:bg-white hover:shadow-sm hover:text-gray-900'
              }`}
            >
              <Zap size={12} className="text-yellow-500" /> Create New Report
            </button>
            <button 
              onClick={() => handleQuickAction('Invite Member')}
              className={`w-full flex items-center gap-2 text-xs px-2 py-1.5 rounded-md transition-colors ${
                isDark ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-600 hover:bg-white hover:shadow-sm hover:text-gray-900'
              }`}
            >
              <Command size={12} className="text-blue-500" /> Invite Member
            </button>
          </div>
        </div>

        {/* Storage Usage Widget */}
        <div className={`p-3 rounded-xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-gray-50 border-gray-100'}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <HardDrive size={12} className={isDark ? 'text-blue-400' : 'text-blue-600'} />
              <span className={`text-xs font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Storage</span>
            </div>
            <span className={`text-[10px] font-mono ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>7.2 GB</span>
          </div>
          <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
            <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" style={{ width: '72%' }}></div>
          </div>
        </div>

      </div>

      {/* User Profile Footer - UPDATED WITH DYNAMIC AVATAR */}
      <div className={`p-4 border-t mt-auto ${isDark ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'}`}>
        <div className="flex items-center gap-3">
          {/* 3. LOGIC AVATAR DINAMIS DI SINI */}
          <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center text-white text-xs font-bold shrink-0 bg-gradient-to-br from-purple-500 to-pink-500">
            {userAvatar ? (
              <img src={userAvatar} alt="User Avatar" className="w-full h-full object-cover" />
            ) : (
              "JD"
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-bold truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>John Doe</p>
            <p className={`text-[10px] truncate ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Admin Workspace</p>
          </div>
          <button className={`p-1.5 rounded-lg transition-colors ${isDark ? 'text-gray-500 hover:text-red-400 hover:bg-red-900/20' : 'text-gray-400 hover:text-red-600 hover:bg-red-50'}`}>
            <LogOut size={16} />
          </button>
        </div>
      </div>

    </aside>
  );
};

export default Sidebar;