// src/components/RevenueChart.jsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import CustomTooltip from './CustomTooltip'; 

const RevenueChart = ({ data, isDark, onPointClick, isComparisonMode }) => { 
  
  return (
    <div className={`p-10 rounded-xl border h-full flex flex-col transition-colors ${
      isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'
    }`}>
      <div className="flex justify-between items-center mb-4 shrink-0">
        <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Revenue Trend</h3>
        {isComparisonMode && (
          <div className="flex gap-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500"></span> Current</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-purple-500 opacity-50"></span> Previous</span>
          </div>
        )}
      </div>
      
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#f3f4f6'} vertical={false} />
            <XAxis dataKey="name" stroke={isDark ? '#9ca3af' : '#9ca3af'} fontSize={12} tickLine={false} axisLine={{ stroke: isDark ? '#374151' : '#e5e7eb' }} />
            <YAxis stroke={isDark ? '#9ca3af' : '#9ca3af'} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
            
            <Tooltip content={<CustomTooltip isDark={isDark} />} cursor={{ stroke: isDark ? '#4b5563' : '#d1d5db', strokeWidth: 1, strokeDasharray: '4 4' }} />
            
            {/* GARIS REVENUE - PASTIKAN ADA onClick DI DOT */}
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="#3b82f6" 
              strokeWidth={3} 
              dot={{ 
                r: 4, 
                fill: isDark ? '#1f2937' : '#fff', 
                strokeWidth: 2, 
                stroke: "#3b82f6", 
                onClick: (_, p) => onPointClick && onPointClick(p.payload) // <-- INI KUNCINYA
              }} 
              activeDot={{ r: 6, strokeWidth: 0, cursor: 'pointer' }} 
            />
            
            {/* GARIS PROFIT - PASTIKAN ADA onClick DI DOT */}
            <Line 
              type="monotone" 
              dataKey="profit" 
              stroke="#10b981" 
              strokeWidth={3} 
              dot={{ 
                r: 4, 
                fill: isDark ? '#1f2937' : '#fff', 
                strokeWidth: 2, 
                stroke: "#10b981", 
                onClick: (_, p) => onPointClick && onPointClick(p.payload) // <-- INI JUGA
              }} 
              activeDot={{ r: 6, strokeWidth: 0, cursor: 'pointer' }} 
            />

            {/* GARIS COMPARISON (Opsional) */}
            {isComparisonMode && (
              <>
                <Line type="monotone" dataKey="prevRevenue" stroke="#a855f7" strokeWidth={2} strokeDasharray="5 5" dot={false} activeDot={false} />
                <Line type="monotone" dataKey="prevProfit" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 5" opacity={0.5} dot={false} activeDot={false} />
              </>
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;