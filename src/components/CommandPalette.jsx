// src/components/CommandPalette.jsx
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LayoutDashboard, Users, Settings, FileText, Moon, Sun, Download, X, ArrowRight } from 'lucide-react';

const CommandPalette = ({ isOpen, onClose, isDark, toggleTheme }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Commands database
  const commands = [
    { id: 'nav-dashboard', label: 'Go to Dashboard', icon: LayoutDashboard, action: () => navigate('/'), category: 'Navigation' },
    { id: 'nav-users', label: 'Go to Team Members', icon: Users, action: () => navigate('/users'), category: 'Navigation' },
    { id: 'nav-settings', label: 'Go to Settings', icon: Settings, action: () => navigate('/settings'), category: 'Navigation' },
    { id: 'export-pdf', label: 'Export PDF Report', icon: FileText, action: () => { /* trigger export */ onClose(); }, category: 'Actions' },
    { id: 'export-csv', label: 'Export CSV Data', icon: Download, action: () => { /* trigger export */ onClose(); }, category: 'Actions' },
    { id: 'toggle-theme', label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode', icon: isDark ? Sun : Moon, action: () => { toggleTheme(); onClose(); }, category: 'Preferences' },
  ];

  // Filter commands based on query
  const filteredCommands = commands.filter(cmd => 
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal */}
      <div className={`relative w-full max-w-lg rounded-xl shadow-2xl border overflow-hidden ${
        isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-700/30">
          <Search size={18} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className={`flex-1 bg-transparent outline-none text-sm ${isDark ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'}`}
          />
          <kbd className={`px-2 py-0.5 text-xs rounded border ${isDark ? 'bg-gray-800 border-gray-700 text-gray-500' : 'bg-gray-100 border-gray-200 text-gray-500'}`}>ESC</kbd>
        </div>

        {/* Results List */}
        <div className="max-h-[300px] overflow-y-auto p-2">
          {filteredCommands.length > 0 ? (
            <div className="space-y-1">
              {filteredCommands.map((cmd, index) => {
                const Icon = cmd.icon;
                const isSelected = index === selectedIndex;
                
                return (
                  <button
                    key={cmd.id}
                    onClick={() => { cmd.action(); onClose(); }}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                      isSelected 
                        ? (isDark ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-50 text-blue-700')
                        : (isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-50')
                    }`}
                  >
                    <Icon size={16} className={isSelected ? '' : (isDark ? 'text-gray-500' : 'text-gray-400')} />
                    <span className="flex-1 text-sm font-medium">{cmd.label}</span>
                    {isSelected && <ArrowRight size={14} />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className={`py-8 text-center text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
              No results found for "{query}"
            </div>
          )}
        </div>

        {/* Footer Hint */}
        <div className={`px-4 py-2 border-t text-xs flex items-center justify-between ${
          isDark ? 'border-gray-800 text-gray-600' : 'border-gray-100 text-gray-400'
        }`}>
          <span>Press <kbd className="px-1 py-0.5 rounded bg-gray-800/50 border border-gray-700 mx-1">↑↓</kbd> to navigate</span>
          <span>Press <kbd className="px-1 py-0.5 rounded bg-gray-800/50 border border-gray-700 mx-1">↵</kbd> to select</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;