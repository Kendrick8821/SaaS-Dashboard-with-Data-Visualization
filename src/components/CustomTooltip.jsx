// src/components/CustomTooltip.jsx
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const CustomTooltip = ({ active, payload, label, isDark }) => {
  if (active && payload && payload.length) {
    const revenue = payload[0]?.value || 0;
    const profit = payload[1]?.value || 0;
    const isProfitPositive = profit > revenue * 0.5; // Simulasi logic

    return (
      <div className={`p-4 rounded-xl border shadow-lg backdrop-blur-sm min-w-[200px] ${
        isDark 
          ? 'bg-gray-900/95 border-gray-700 text-white' 
          : 'bg-white/95 border-gray-200 text-gray-900'
      }`}>
        {/* Header Tooltip */}
        <p className={`text-xs font-bold mb-3 pb-2 border-b ${
          isDark ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-500'
        }`}>
          {label} 2024
        </p>

        {/* Revenue Info */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Revenue</span>
          </div>
          <span className="text-sm font-bold">${revenue.toLocaleString()}</span>
        </div>

        {/* Profit Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Profit</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-bold">${profit.toLocaleString()}</span>
            {isProfitPositive ? (
              <TrendingUp size={12} className="text-green-500" />
            ) : (
              <TrendingDown size={12} className="text-red-500" />
            )}
          </div>
        </div>

        {/* Footer Mini Stats */}
        <div className={`mt-3 pt-2 border-t text-xs ${
          isDark ? 'border-gray-700 text-gray-500' : 'border-gray-200 text-gray-500'
        }`}>
          Margin: {((profit / revenue) * 100).toFixed(1)}%
        </div>
      </div>
    );
  }

  return null;
};

export default CustomTooltip;