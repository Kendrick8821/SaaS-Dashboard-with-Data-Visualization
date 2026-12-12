// src/components/FilterBar.jsx
import { Calendar, Globe, Package, Users, Radio, Smartphone, RotateCcw, ChevronDown } from 'lucide-react';

const FilterBar = ({ 
  filters, 
  setFilters, 
  options, 
  dateRanges, 
  onReset, 
  hasActiveFilters,
  isDark 
}) => {
  
  // Reusable select component styling
  const selectClass = `appearance-none pl-9 pr-8 py-2 rounded-lg border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 w-full ${
    isDark 
      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' 
      : 'bg-white border-gray-200 text-gray-700 shadow-sm'
  }`;

  const iconClass = `absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`;
  const chevronClass = `absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${isDark ? 'text-gray-500' : 'text-gray-400'}`;

  return (
    <div className={`rounded-xl border p-4 mb-6 ${isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
      <div className="flex flex-col lg:flex-row gap-3 items-start lg:items-center">
        
        {/* Date Range Selector */}
        <div className="relative min-w-[160px]">
          <Calendar size={14} className={iconClass} />
          <select 
            value={filters.dateRange}
            onChange={(e) => setFilters.setDateRange(e.target.value)}
            className={selectClass}
          >
            {dateRanges.map(range => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>
          <ChevronDown size={12} className={chevronClass} />
        </div>

        {/* Divider (hidden on mobile) */}
        <div className={`hidden lg:block w-px h-8 ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}></div>

        {/* Country Filter */}
        <div className="relative min-w-[140px]">
          <Globe size={14} className={iconClass} />
          <select 
            value={filters.country}
            onChange={(e) => setFilters.setCountry(e.target.value)}
            className={selectClass}
          >
            {options.countries.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <ChevronDown size={12} className={chevronClass} />
        </div>

        {/* Product Filter */}
        <div className="relative min-w-[140px]">
          <Package size={14} className={iconClass} />
          <select 
            value={filters.product}
            onChange={(e) => setFilters.setProduct(e.target.value)}
            className={selectClass}
          >
            {options.products.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <ChevronDown size={12} className={chevronClass} />
        </div>

        {/* Customer Type Filter */}
        <div className="relative min-w-[140px]">
          <Users size={14} className={iconClass} />
          <select 
            value={filters.customerType}
            onChange={(e) => setFilters.setCustomerType(e.target.value)}
            className={selectClass}
          >
            {options.customerTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <ChevronDown size={12} className={chevronClass} />
        </div>

        {/* Channel Filter */}
        <div className="relative min-w-[140px]">
          <Radio size={14} className={iconClass} />
          <select 
            value={filters.channel}
            onChange={(e) => setFilters.setChannel(e.target.value)}
            className={selectClass}
          >
            {options.channels.map(ch => <option key={ch} value={ch}>{ch}</option>)}
          </select>
          <ChevronDown size={12} className={chevronClass} />
        </div>

        {/* Device Filter */}
        <div className="relative min-w-[140px]">
          <Smartphone size={14} className={iconClass} />
          <select 
            value={filters.device}
            onChange={(e) => setFilters.setDevice(e.target.value)}
            className={selectClass}
          >
            {options.devices.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <ChevronDown size={12} className={chevronClass} />
        </div>

        {/* Reset Button (Only show when filters active) */}
        {hasActiveFilters && (
          <button 
            onClick={onReset}
            className={`ml-auto flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              isDark 
                ? 'text-red-400 hover:bg-red-900/20' 
                : 'text-red-600 hover:bg-red-50'
            }`}
          >
            <RotateCcw size={12} />
            Reset Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;