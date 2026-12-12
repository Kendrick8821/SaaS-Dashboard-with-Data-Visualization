// src/components/HeaderControls.jsx
import { useState, useRef, useEffect } from 'react';
import { Bell, User, LogOut, Settings as SettingsIcon, ChevronDown, CheckCheck, Shield, Pencil } from 'lucide-react';
import { Link } from 'react-router-dom';
import useRealtimeNotifications from '../hooks/useRealtimeNotifications';
import { useRBAC } from '../context/RBACContext';
import { useUser } from '../context/UserContext'; // 1. IMPORT USER CONTEXT

const HeaderControls = ({ isDark, toggleTheme }) => {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  // Get RBAC state and methods
  const { currentRole, setCurrentRole, roles } = useRBAC();
  
  // 2. AMBIL DATA AVATAR DARI GLOBAL STATE
  const { userAvatar } = useUser();
  
  // Call realtime notification hook
  const { notifications, unreadCount, markAllAsRead, markAsRead } = useRealtimeNotifications();
  
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotif(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Role options for the switcher
  const roleOptions = [
    { value: 'ADMIN', label: 'Admin', icon: Shield, color: 'text-red-500' },
    { value: 'EDITOR', label: 'Editor', icon: Pencil, color: 'text-blue-500' },
    { value: 'USER', label: 'Viewer', icon: User, color: 'text-gray-500' },
  ];

  return (
    <div className="flex items-center gap-4">
      
      {/* --- ROLE SWITCHER --- */}
      <div className={`hidden md:flex items-center gap-2 p-1.5 rounded-lg border ${isDark ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-white'}`}>
        <span className={`text-[10px] font-bold uppercase tracking-wider px-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Role:</span>
        
        <div className="flex gap-0.5">
          {roleOptions.map((role) => {
            const Icon = role.icon;
            const isActive = currentRole === role.value;
            
            return (
              <button
                key={role.value}
                onClick={() => setCurrentRole(role.value)}
                className={`p-1.5 rounded-md transition-all relative group ${
                  isActive 
                    ? `${isDark ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'} ring-1 ring-blue-500` 
                    : `${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`
                }`}
                title={roles[role.value].label}
              >
                <Icon size={14} className={isActive ? role.color : ''} />
                
                {/* Tooltip on hover */}
                <span className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 ${
                  isDark ? 'bg-gray-900 text-white' : 'bg-gray-800 text-white'
                }`}>
                  {roles[role.value].label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      
      {/* --- NOTIFICATION BELL REALTIME --- */}
      <div className="relative" ref={notifRef}>
        <button 
          onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
          className={`p-2 rounded-lg transition-colors relative ${
            isDark ? 'hover:bg-gray-800 text-gray-400 hover:text-white' : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          <Bell size={20} />
          {/* Red pulsing badge */}
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-white dark:border-gray-900"></span>
            </span>
          )}
        </button>

        {/* Notification Dropdown */}
        {showNotif && (
          <div className={`absolute right-0 mt-2 w-80 rounded-xl shadow-xl border z-50 overflow-hidden ${
            isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <div className={`p-3 border-b flex justify-between items-center ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
              <h3 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Notifications {unreadCount > 0 && `(${unreadCount})`}
              </h3>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead}
                  className="text-xs text-blue-500 cursor-pointer hover:underline flex items-center gap-1"
                >
                  <CheckCheck size={12} /> Mark all read
                </button>
              )}
            </div>
            
            <div className="max-h-64 overflow-y-auto custom-scrollbar">
              {notifications.length > 0 ? (
                notifications.map(notif => (
                  <div 
                    key={notif.id} 
                    onClick={() => markAsRead(notif.id)}
                    className={`p-3 border-b last:border-0 transition-colors cursor-pointer ${
                      notif.unread 
                        ? (isDark ? 'bg-blue-900/10 border-l-2 border-l-blue-500' : 'bg-blue-50/50 border-l-2 border-l-blue-500') 
                        : ''
                    } ${isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <p className={`text-sm ${isDark ? 'text-gray-200' : 'text-gray-800'} ${notif.unread ? 'font-medium' : ''}`}>
                        {notif.text}
                      </p>
                      {notif.unread && <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5"></div>}
                    </div>
                    <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{notif.time}</p>
                  </div>
                ))
              ) : (
                <div className={`py-8 text-center text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  No notifications yet
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* --- THEME TOGGLE --- */}
      <button 
        onClick={toggleTheme}
        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
          isDark 
            ? 'bg-gray-800 border-gray-700 text-yellow-400 hover:bg-gray-700' 
            : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
        }`}
      >
        {isDark ? '☀️ Light' : ' Dark'}
      </button>

      {/* --- USER PROFILE DROPDOWN --- */}
      <div className="relative" ref={profileRef}>
        <button 
          onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
          className={`flex items-center gap-2 p-1 pr-3 rounded-full border transition-all ${
            isDark ? 'border-gray-700 hover:bg-gray-800' : 'border-gray-200 hover:bg-gray-50 bg-white'
          }`}
        >
          {/* 3. LOGIC AVATAR DINAMIS DI SINI */}
          <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center text-white text-xs font-bold bg-gradient-to-br from-indigo-500 to-purple-600">
            {userAvatar ? (
              <img src={userAvatar} alt="User Avatar" className="w-full h-full object-cover" />
            ) : (
              "JD"
            )}
          </div>
          <ChevronDown size={14} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
        </button>

        {/* Profile Dropdown Menu */}
        {showProfile && (
          <div className={`absolute right-0 mt-2 w-48 rounded-xl shadow-xl border z-50 py-1 ${
            isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <div className={`px-4 py-3 border-b ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
              <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>John Doe</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>john@saasify.com</p>
              {/* Show current role in profile menu */}
              <p className={`text-[10px] mt-1 uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                {roles[currentRole].label}
              </p>
            </div>
            
            {/* GANTI BUTTON JADI LINK UNTUK NAVIGASI */}
            <Link 
              to="/profile" 
              className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 ${
                isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <User size={16} /> View Profile
            </Link>
            
            <Link 
              to="/settings" 
              className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 ${
                isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <SettingsIcon size={16} /> Account Settings
            </Link>
            
            <div className={`my-1 border-t ${isDark ? 'border-gray-700' : 'border-gray-100'}`}></div>
            
            <button className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20`}>
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        )}
      </div>

    </div>
  );
};

export default HeaderControls;