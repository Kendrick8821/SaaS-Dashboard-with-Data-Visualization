// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react'; 
import Sidebar from './components/Sidebar';
import useDarkMode from './hooks/useDarkMode';
import HeaderControls from './components/HeaderControls';
import CommandPalette from './components/CommandPalette'; 
import { useRBAC } from './context/RBACContext'; 

// Import Halaman Utama
import DashboardHome from './pages/DashboardHome';
import UsersPage from './pages/UsersPage';
import SettingsPage from './pages/SettingsPage';

// Import Halaman Baru untuk Navigasi Sidebar & Profil
import ProjectDetail from './pages/ProjectDetail';
import QuickActionsPage from './pages/QuickActionsPage';
import ProfilePage from './pages/ProfilePage'; // 1. IMPORT PROFILE PAGE

function App() {
  const { isDark, toggle } = useDarkMode();
  const { canAccessPage } = useRBAC(); 
  
  // State hanya untuk Command Palette (Ctrl+K)
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  
  // Listener manual Ctrl+K
  useEffect(() => { 
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Router>
      <div className={`flex min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
        
        {/* Sidebar Tetap di Kiri */}
        <Sidebar isDark={isDark} />

        {/* Area Konten Utama di Kanan */}
        <main className="flex-1 overflow-y-auto relative">
          {/* Header Glassmorphism */}
          <header className={`flex justify-end items-center gap-4 p-4 border-b sticky top-0 z-40 backdrop-blur-md transition-colors ${
            isDark ? 'border-gray-800 bg-gray-900/80' : 'border-gray-200 bg-white/80'
          }`}>
            
            {/* Hint Ctrl+K */}
            <div className={`hidden md:flex items-center gap-1 px-2 py-1 rounded border text-[10px] font-mono select-none ${
              isDark ? 'border-gray-700 text-gray-500' : 'border-gray-200 text-gray-400'
            }`}>
              <span>⌘</span><span>K</span>
            </div>

            <HeaderControls isDark={isDark} toggleTheme={toggle} />
          </header>

          {/* Routing Switcher with RBAC Protection & New Routes */}
          <div className="p-8 min-h-[calc(100vh-73px)]">
            <Routes>
              {/* Dashboard is always accessible */}
              <Route path="/" element={<DashboardHome isDark={isDark} />} />
              
              {/* Protected Routes: Redirect to home if no access */}
              <Route 
                path="/users" 
                element={canAccessPage('users') ? <UsersPage isDark={isDark} /> : <Navigate to="/" replace />} 
              />
              <Route 
                path="/settings" 
                element={canAccessPage('settings') ? <SettingsPage isDark={isDark} /> : <Navigate to="/" replace />} 
              />

              {/* NEW ROUTES FOR SIDEBAR & PROFILE NAVIGATION */}
              <Route path="/projects/:projectName" element={<ProjectDetail isDark={isDark} />} />
              <Route path="/actions/:actionType" element={<QuickActionsPage isDark={isDark} />} />
              <Route path="/profile" element={<ProfilePage isDark={isDark} />} /> {/* 2. ADD PROFILE ROUTE */}
              
              {/* Catch-all redirect for unauthorized paths */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>

        {/* Command Palette Modal */}
        <CommandPalette 
          isOpen={isCommandPaletteOpen} 
          onClose={() => setIsCommandPaletteOpen(false)} 
          isDark={isDark}
          toggleTheme={toggle}
        />

      </div>
    </Router>
  );
}

export default App;