// src/components/InsightCard.jsx
import { TrendingUp, AlertTriangle, Info, Sparkles, X } from 'lucide-react';

const iconMap = {
  TrendingUp: TrendingUp,
  AlertTriangle: AlertTriangle,
  Info: Info,
  Sparkles: Sparkles
};

const colorMap = {
  success: { bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-400', icon: 'text-green-500' },
  warning: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', text: 'text-yellow-400', icon: 'text-yellow-500' },
  info: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400', icon: 'text-blue-500' },
  neutral: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-400', icon: 'text-purple-500' }
};

const InsightCard = ({ insight, onClose, isDark }) => {
  const Icon = iconMap[insight.icon] || Info;
  const colors = colorMap[insight.type];

  return (
    <div className={`relative p-4 rounded-xl border backdrop-blur-sm transition-all hover:scale-[1.02] ${colors.bg} ${colors.border}`}>
      <button 
        onClick={onClose}
        className={`absolute top-3 right-3 p-1 rounded-md transition-colors ${isDark ? 'hover:bg-white/10 text-gray-500' : 'hover:bg-black/5 text-gray-400'}`}
      >
        <X size={14} />
      </button>
      
      <div className="flex items-start gap-3 pr-6">
        <div className={`p-2 rounded-lg bg-white/5 shrink-0`}>
          <Icon size={18} className={colors.icon} />
        </div>
        
        <div>
          <h4 className={`text-sm font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{insight.title}</h4>
          <p className={`text-xs leading-relaxed ${colors.text}`}>{insight.message}</p>
        </div>
      </div>
    </div>
  );
};

export default InsightCard;