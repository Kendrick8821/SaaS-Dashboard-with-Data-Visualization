// src/components/AdvancedCharts.jsx
import { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import { BarChart3, PieChart as PieIcon, Filter, CalendarDays, Mountain } from 'lucide-react';

// Mock Data for Different Charts
const channelData = [
  { name: 'Organic', revenue: 45000 },
  { name: 'Paid Ads', revenue: 38000 },
  { name: 'Referral', revenue: 29000 },
  { name: 'Direct', revenue: 22000 },
  { name: 'Social', revenue: 18000 },
];

const customerData = [
  { name: 'Enterprise', value: 35, color: '#6366f1' },
  { name: 'Pro', value: 45, color: '#8b5cf6' },
  { name: 'Starter', value: 65, color: '#a78bfa' },
  { name: 'Free', value: 120, color: '#c4b5fd' },
];

const funnelData = [
  { stage: 'Visitors', value: 12500 },
  { stage: 'Signups', value: 4200 },
  { stage: 'Trials', value: 1800 },
  { stage: 'Paid', value: 650 },
];

const heatmapData = Array.from({ length: 7 }, (_, day) => ({
  day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][day],
  ...Object.fromEntries(Array.from({ length: 24 }, (_, hour) => [`${hour}h`, Math.floor(Math.random() * 100)]))
}));

const areaData = [
  { month: 'Jan', users: 4000, revenue: 2400 },
  { month: 'Feb', users: 3000, revenue: 1398 },
  { month: 'Mar', users: 9800, revenue: 6800 },
  { month: 'Apr', users: 3908, revenue: 2100 },
  { month: 'May', users: 4800, revenue: 3200 },
  { month: 'Jun', users: 3800, revenue: 2500 },
];

const tabs = [
  { id: 'bar', label: 'By Channel', icon: BarChart3 },
  { id: 'donut', label: 'Customers', icon: PieIcon },
  { id: 'funnel', label: 'Conversion', icon: Filter },
  { id: 'heatmap', label: 'Activity', icon: CalendarDays },
  { id: 'area', label: 'Growth', icon: Mountain },
];

const AdvancedCharts = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState('bar');

  // Custom tooltip formatter
  const formatValue = (value) => {
    if (typeof value === 'number') return value.toLocaleString();
    return value;
  };

  return (
    <div className={`rounded-xl border overflow-hidden ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
      {/* Tabs Header */}
      <div className={`flex border-b overflow-x-auto ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                isActive 
                  ? 'border-blue-500 text-blue-500 bg-blue-500/5' 
                  : `border-transparent ${isDark ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Chart Content Area */}
      <div className="p-6 h-[400px]">
        
        {/* BAR CHART: Revenue by Channel */}
        {activeTab === 'bar' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={channelData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#374151' : '#f3f4f6'} />
              <XAxis dataKey="name" stroke={isDark ? '#9ca3af' : '#6b7280'} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} fontSize={12} tickLine={false} axisLine={false} tickFormatter={formatValue} />
              <Tooltip 
                contentStyle={{ backgroundColor: isDark ? '#1f2937' : '#fff', borderColor: isDark ? '#374151' : '#e5e7eb', borderRadius: '8px' }}
                itemStyle={{ color: isDark ? '#e5e7eb' : '#111827' }}
                formatter={(value) => [`$${formatValue(value)}`, 'Revenue']}
              />
              <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {/* DONUT CHART: Customer Composition */}
        {activeTab === 'donut' && (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={customerData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {customerData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: isDark ? '#1f2937' : '#fff', borderColor: isDark ? '#374151' : '#e5e7eb', borderRadius: '8px' }}
                formatter={(value) => [`${value} Users`, 'Count']}
              />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        )}

        {/* FUNNEL CHART: Conversion Flow */}
        {activeTab === 'funnel' && (
          <div className="flex flex-col items-center justify-center h-full space-y-4">
            {funnelData.map((item, index) => {
              const widthPercent = (item.value / funnelData[0].value) * 100;
              const conversionRate = index > 0 ? ((item.value / funnelData[index - 1].value) * 100).toFixed(1) : null;
              
              return (
                <div key={index} className="w-full max-w-md flex flex-col items-center">
                  <div 
                    className={`h-12 rounded-lg flex items-center justify-between px-4 text-white font-bold transition-all duration-500 ${
                      index === 0 ? 'bg-blue-600' : 
                      index === 1 ? 'bg-indigo-600' : 
                      index === 2 ? 'bg-purple-600' : 'bg-emerald-600'
                    }`}
                    style={{ width: `${Math.max(widthPercent, 20)}%` }}
                  >
                    <span>{item.stage}</span>
                    <span>{formatValue(item.value)}</span>
                  </div>
                  {conversionRate && (
                    <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      ↓ {conversionRate}% conversion
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* HEATMAP: User Activity */}
        {activeTab === 'heatmap' && (
          <div className="h-full overflow-auto custom-scrollbar">
            <div className="grid grid-cols-[80px_repeat(24,1fr)] gap-1 min-w-[800px]">
              {/* Header Row */}
              <div></div>
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className={`text-[10px] text-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{i}h</div>
              ))}
              
              {/* Data Rows */}
              {heatmapData.map((row, dayIndex) => (
                <div key={dayIndex} className="contents">
                  <div className={`text-xs font-medium flex items-center ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{row.day}</div>
                  {Object.entries(row).filter(([k]) => k !== 'day').map(([hour, val]) => (
                    <div 
                      key={hour}
                      className={`aspect-square rounded-sm ${
                        val > 75 ? 'bg-blue-600' : 
                        val > 50 ? 'bg-blue-500' : 
                        val > 25 ? 'bg-blue-400' : 
                        val > 10 ? 'bg-blue-300' : 'bg-blue-100 dark:bg-blue-900/30'
                      }`}
                      title={`${row.day} ${hour}: ${val} activities`}
                    ></div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AREA CHART: Cumulative Growth */}
        {activeTab === 'area' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={areaData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#374151' : '#f3f4f6'} />
              <XAxis dataKey="month" stroke={isDark ? '#9ca3af' : '#6b7280'} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: isDark ? '#1f2937' : '#fff', borderColor: isDark ? '#374151' : '#e5e7eb', borderRadius: '8px' }}
              />
              <Area type="monotone" dataKey="users" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorUsers)" />
              <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        )}

      </div>
    </div>
  );
};

export default AdvancedCharts;