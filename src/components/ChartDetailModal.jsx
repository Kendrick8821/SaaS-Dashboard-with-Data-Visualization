// src/components/ChartDetailModal.jsx
import { X, TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';

const ChartDetailModal = ({ isOpen, onClose, data, isDark }) => {
  // Guard clause: kalau gak ada data, jangan render apa-apa
  if (!isOpen || !data) return null;

  // Ambil data dengan fallback 0 biar gak NaN
  const revenue = Number(data.revenue) || 0;
  const profit = Number(data.profit) || 0;
  const users = Number(data.users) || 0;
  const month = data.name || 'Unknown';

  // Perhitungan margin yang aman (hindari division by zero)
  const profitMargin = revenue > 0 
    ? ((profit / revenue) * 100).toFixed(1) 
    : '0.0';
  
  const isProfitPositive = profit >= 0;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">
      {/* Backdrop dengan blur */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className={`relative w-full max-w-md rounded-2xl shadow-2xl border overflow-hidden transform transition-all scale-100 ${
        isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        
        {/* Header */}
        <div className={`flex items-center justify-between p-5 border-b ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
          <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {month} 2024 Details
          </h3>
          <button 
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
          >
            <X size={18} />
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="p-5 grid grid-cols-2 gap-4">
          
          {/* Revenue Card */}
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-blue-50/50 border-blue-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              <DollarSign size={14} className="text-blue-500" />
              <span className={`text-xs font-medium uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Revenue</span>
            </div>
            <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              ${revenue.toLocaleString('id-ID')}
            </p>
          </div>

          {/* Profit Card */}
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-green-50/50 border-green-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              {isProfitPositive ? <TrendingUp size={14} className="text-green-500" /> : <TrendingDown size={14} className="text-red-500" />}
              <span className={`text-xs font-medium uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Profit</span>
            </div>
            <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              ${profit.toLocaleString('id-ID')}
            </p>
          </div>

          {/* Users Card */}
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-purple-50/50 border-purple-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Users size={14} className="text-purple-500" />
              <span className={`text-xs font-medium uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Active Users</span>
            </div>
            <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {users.toLocaleString('id-ID')}
            </p>
          </div>

          {/* Margin Card */}
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-orange-50/50 border-orange-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={14} className="text-orange-500" />
              <span className={`text-xs font-medium uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Margin</span>
            </div>
            <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {profitMargin}%
            </p>
          </div>
        </div>

        {/* Footer Action */}
        <div className={`p-5 border-t flex justify-end ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
          <button 
            onClick={onClose}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              isDark ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChartDetailModal;