// src/components/ActivityFeed.jsx
import { LogIn, CreditCard, Server, AlertCircle, RefreshCw, Pause, Play, Trash2 } from 'lucide-react';

const iconMap = {
  LogIn: LogIn,
  CreditCard: CreditCard,
  Server: Server,
  AlertCircle: AlertCircle,
  RefreshCw: RefreshCw
};

const colorMap = {
  user: 'text-blue-500 bg-blue-500/10',
  sale: 'text-green-500 bg-green-500/10',
  system: 'text-orange-500 bg-orange-500/10',
  alert: 'text-red-500 bg-red-500/10',
  update: 'text-purple-500 bg-purple-500/10'
};

const ActivityFeed = ({ activities, isPaused, onTogglePause, onClear, isDark }) => {
  return (
    <div className={`rounded-xl border overflow-hidden flex flex-col h-[400px] ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
      {/* Header */}
      <div className={`flex items-center justify-between p-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
        <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Live Activity</h3>
        <div className="flex gap-2">
          <button 
            onClick={onTogglePause}
            className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
            title={isPaused ? 'Resume Feed' : 'Pause Feed'}
          >
            {isPaused ? <Play size={14} /> : <Pause size={14} />}
          </button>
          <button 
            onClick={onClear}
            className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
            title="Clear All"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Activity List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
        {activities.length > 0 ? (
          activities.map((activity, index) => {
            const Icon = iconMap[activity.icon] || LogIn;
            const colors = colorMap[activity.type] || colorMap.user;
            const isNew = index === 0; // First item is always newest

            return (
              <div 
                key={activity.id}
                className={`flex items-start gap-3 p-3 rounded-lg transition-all ${
                  isNew ? 'animate-slide-in-right bg-blue-500/5' : ''
                } ${isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}
              >
                <div className={`p-2 rounded-lg shrink-0 ${colors}`}>
                  <Icon size={14} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className={`text-sm leading-snug ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {activity.text}
                  </p>
                  <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    {activity.timeAgo}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <div className={`flex flex-col items-center justify-center h-full text-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            <p className="text-sm">No activities yet</p>
            <p className="text-xs mt-1">Waiting for real-time events...</p>
          </div>
        )}
      </div>

      {/* Footer Status */}
      <div className={`p-3 border-t text-xs flex items-center justify-between ${isDark ? 'border-gray-700 text-gray-500' : 'border-gray-100 text-gray-400'}`}>
        <span>{activities.length} events captured</span>
        <span className={`flex items-center gap-1.5 ${isPaused ? 'text-yellow-500' : 'text-green-500'}`}>
          <span className={`w-2 h-2 rounded-full ${isPaused ? 'bg-yellow-500' : 'bg-green-500 animate-pulse'}`}></span>
          {isPaused ? 'Paused' : 'Live'}
        </span>
      </div>
    </div>
  );
};

export default ActivityFeed;