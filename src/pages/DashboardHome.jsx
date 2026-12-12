// src/pages/DashboardHome.jsx
import { useState, useEffect, useMemo, lazy, Suspense } from 'react'; 
import { exportToCSV, exportToPDF } from '../utils/exportUtils'; 
import { Download, Calendar, FileText, Activity, Pause, GitCompare, Printer, X, DollarSign, Users, TrendingUp, TrendingDown, ShoppingCart, Percent, UserPlus, Wallet } from 'lucide-react'; 
import ChartDetailModal from '../components/ChartDetailModal'; 
import InsightCard from '../components/InsightCard'; 
import PrintReport from '../components/PrintReport'; 
import AdvancedCharts from '../components/AdvancedCharts'; 
import FilterBar from '../components/FilterBar'; 
import Skeleton from '../components/Skeleton'; 
import { revenueData } from '../data/dummyData'; 
import { useToast } from '../context/ToastContext'; 
import { useRBAC } from '../context/RBACContext'; 
import useCountUp from '../hooks/useCountUp'; 
import useRealtimeData from '../hooks/useRealtimeData'; 
import useSmartInsights from '../hooks/useSmartInsights'; 
import useActivityFeed from '../hooks/useActivityFeed'; 
import useDashboardFilters from '../hooks/useDashboardFilters'; 

// LAZY LOAD HEAVY COMPONENTS FOR PERFORMANCE OPTIMIZATION
const RevenueChart = lazy(() => import('../components/RevenueChart'));
const UserMap = lazy(() => import('../components/UserMap'));
const ActivityFeed = lazy(() => import('../components/ActivityFeed'));

/**
 * Universal fallback wrapper for lazy-loaded components
 */
const LazyFallback = ({ isDark }) => (
  <div className={`p-6 rounded-xl border h-full flex flex-col ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
    <Skeleton className="h-6 w-32 mb-6" />
    <div className="flex-1 space-y-4">
      {[...Array(5)].map((_, i) => (
        <Skeleton key={i} className="h-8 w-full" />
      ))}
    </div>
  </div>
);

const DashboardHome = ({ isDark }) => {
  const { addToast } = useToast(); 
  const { hasPermission } = useRBAC(); 
  
  // Initialize realtime data hook FIRST to get live stream
  const { data: liveRevenueData, isLive, toggleLive } = useRealtimeData(revenueData, 5000);

  // Initialize advanced filters hook with LIVE revenue data (FIXED PIPELINE)
  const { 
    filters, 
    setFilters, 
    filteredData, 
    resetFilters, 
    hasActiveFilters, 
    options, 
    dateRanges 
  } = useDashboardFilters(liveRevenueData); // <-- UBAH revenueData JADI liveRevenueData

  const [isLoading, setIsLoading] = useState(true);

  // Simulate data fetching on mount
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Generate smart insights automatically based on filtered data
  const insights = useSmartInsights(filteredData);
  const [visibleInsights, setVisibleInsights] = useState(insights.map(i => i.id));

  // Initialize activity feed with 5 initial items
  const { activities, isPaused, togglePause, clearAll } = useActivityFeed(5);

  // Initialize count-up animations for main metrics
  const animatedRevenue = useCountUp(16540, 1500, '');
  const animatedUsers = useCountUp(1240, 1500, '');

  // State for chart drill-down modal
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [isComparisonMode, setIsComparisonMode] = useState(false);
  const [showPrintPreview, setShowPrintPreview] = useState(false);

  // Handler for chart point click - RESTORED
  const handlePointClick = (pointData) => {
    setSelectedPoint(pointData);
  };

  // Handler to dismiss insight cards
  const closeInsight = (id) => {
    setVisibleInsights(prev => prev.filter(iid => iid !== id));
  };

  // Handler to open print preview and trigger system print dialog
  const handlePrint = () => {
    setShowPrintPreview(true);
    setTimeout(() => window.print(), 300);
  };

  // Generate dummy previous period data for comparison using filtered data
  const previousPeriodData = useMemo(() => {
    if (!filteredData || filteredData.length === 0) return [];
    
    return filteredData.map((item) => ({
      ...item,
      revenue: Math.max(0, Math.floor(item.revenue * (0.7 + Math.random() * 0.3))),
      profit: Math.max(0, Math.floor(item.profit * (0.6 + Math.random() * 0.4))),
      users: Math.max(0, Math.floor((item.users || 0) * 0.85)),
    }));
  }, [filteredData]);

  // Merge current and previous data when comparison mode is active
  const displayChartData = useMemo(() => {
    if (!isComparisonMode) return filteredData;
    
    return filteredData.map((current, i) => {
      const prev = previousPeriodData[i] || {};
      return {
        ...current,
        prevRevenue: prev.revenue || 0,
        prevProfit: prev.profit || 0,
      };
    });
  }, [filteredData, previousPeriodData, isComparisonMode]);

  // Export handlers using filtered data
  const handleExportCSV = () => {
    exportToCSV(filteredData, `revenue-report-${filters.dateRange}.csv`);
    addToast('CSV report downloaded successfully!', 'success');
  };

  const handleExportPDF = () => {
    exportToPDF(filteredData, `saas-report-${filters.dateRange}.pdf`);
    addToast('PDF report generated & downloaded!', 'success');
  };

  // Define comprehensive KPI metrics with mock growth data
  const kpiMetrics = [
    { 
      label: 'Total Revenue', 
      value: `$${animatedRevenue}`, 
      change: '+14.2%', 
      isPositive: true, 
      icon: DollarSign,
      color: 'blue'
    },
    { 
      label: 'MRR', 
      value: '$42.8K', 
      change: '+8.5%', 
      isPositive: true, 
      icon: Wallet,
      color: 'indigo'
    },
    { 
      label: 'Active Users', 
      value: animatedUsers.toLocaleString(), 
      change: '+8.7%', 
      isPositive: true, 
      icon: Users,
      color: 'purple'
    },
    { 
      label: 'New Users', 
      value: '342', 
      change: '+12.1%', 
      isPositive: true, 
      icon: UserPlus,
      color: 'cyan'
    },
    { 
      label: 'Orders', 
      value: '1,893', 
      change: '-2.4%', 
      isPositive: false, 
      icon: ShoppingCart,
      color: 'orange'
    },
    { 
      label: 'Conversion Rate', 
      value: '3.2%', 
      change: '+0.4%', 
      isPositive: true, 
      icon: Percent,
      color: 'emerald'
    },
    { 
      label: 'Churn Rate', 
      value: '1.8%', 
      change: '-0.3%', 
      isPositive: true, 
      icon: TrendingDown,
      color: 'rose'
    },
    { 
      label: 'ARPU', 
      value: '$134', 
      change: '+5.6%', 
      isPositive: true, 
      icon: TrendingUp,
      color: 'amber'
    },
  ];

  // Loading skeleton view
  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        {/* Header Skeleton */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-2 w-full md:w-auto">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          <div className="flex gap-3 w-full md:w-auto justify-end">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>

        {/* Insights Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2].map(i => (
            <div key={i} className={`p-4 rounded-xl border h-24 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
              <Skeleton className="h-4 w-32 mb-2" />
              <Skeleton className="h-3 w-full" />
            </div>
          ))}
        </div>

        {/* Filter Bar Skeleton */}
        <div className={`p-4 rounded-xl border h-16 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
           <div className="flex gap-3">
             {[1,2,3,4,5,6].map(i => <Skeleton key={i} className="h-8 w-28 rounded-lg" />)}
           </div>
        </div>

        {/* KPI Cards Skeleton - 4x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className={`p-5 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
              <div className="flex justify-between items-start mb-3">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-8 w-8 rounded-lg" />
              </div>
              <Skeleton className="h-8 w-24 mb-2" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>

        {/* Advanced Charts Skeleton */}
        <div className={`p-6 rounded-xl border h-[450px] ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
           <Skeleton className="h-6 w-32 mb-6" />
           <div className="flex gap-2 mb-6">
             {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-8 w-24 rounded-md" />)}
           </div>
           <Skeleton className="h-[calc(100%-5rem)] w-full" />
        </div>

        {/* Chart & Feed Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={`lg:col-span-2 p-6 rounded-xl border h-80 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
            <Skeleton className="h-6 w-32 mb-6" />
            <Skeleton className="h-[calc(100%-2rem)] w-full" />
          </div>
          <div className={`lg:col-span-1 p-6 rounded-xl border h-80 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
             <Skeleton className="h-6 w-32 mb-4" />
             <div className="space-y-3">{[1,2,3,4].map(i => <Skeleton key={i} className="h-12 w-full" />)}</div>
          </div>
        </div>

        {/* Map Skeleton */}
        <div className={`p-6 rounded-xl border h-[400px] ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
           <Skeleton className="h-6 w-32 mb-6" />
           <Skeleton className="h-[calc(100%-2rem)] w-full" />
        </div>
      </div>
    );
  }
  
  // Main dashboard view
  return (
    <div className="space-y-8 relative">
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>SaaS Analytics</h1>
            <p className={`${isDark ? 'text-gray-200' : 'text-gray-500'} mt-1`}>Overview of your business performance this month.</p>
          </div>
          
          {/* Live Update Indicator */}
          <button 
            onClick={toggleLive}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
              isLive 
                ? 'bg-green-500/10 border-green-500/30 text-green-500' 
                : 'bg-gray-500/10 border-gray-500/30 text-gray-500'
            }`}
          >
            {isLive ? <Activity size={14} className="animate-pulse" /> : <Pause size={14} />}
            {isLive ? 'LIVE UPDATES' : 'PAUSED'}
          </button>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {/* Comparison Mode Toggle */}
          <button 
            onClick={() => setIsComparisonMode(!isComparisonMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all border ${
              isComparisonMode 
                ? 'bg-purple-600 border-purple-500 text-white shadow-[0_0_15px_rgba(147,51,234,0.3)]' 
                : (isDark ? 'border-gray-600 text-gray-300 hover:bg-gray-800' : 'border-gray-300 text-gray-700 hover:bg-gray-50')
            }`}
          >
            <GitCompare size={16} />
            {isComparisonMode ? 'Comparing' : 'Compare Period'}
          </button>

          {/* Export & Print Buttons - Conditionally rendered based on permissions */}
          {hasPermission('canExport') && (
            <div className="flex gap-2">
              <button 
                onClick={handleExportCSV} 
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all border ${
                  isDark 
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-800' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
                title="Download CSV"
              >
                <Download size={16} />
                CSV
              </button>

              <button 
                onClick={handleExportPDF}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm ${
                  isDark 
                    ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
                title="Download PDF Report"
              >
                <FileText size={16} />
                PDF Report
              </button>

              {/* Print Button */}
              <button 
                onClick={handlePrint}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all border no-print ${
                  isDark 
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-800' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
                title="Print Report"
              >
                <Printer size={16} />
                Print
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Smart Insights Section */}
      {visibleInsights.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in-up">
          {insights.filter(i => visibleInsights.includes(i.id)).map(insight => (
            <InsightCard 
              key={insight.id} 
              insight={insight} 
              onClose={() => closeInsight(insight.id)} 
              isDark={isDark} 
            />
          ))}
        </div>
      )}

      {/* ADVANCED FILTER BAR */}
      <FilterBar 
        filters={filters}
        setFilters={setFilters}
        options={options}
        dateRanges={dateRanges}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
        isDark={isDark}
      />

      {/* COMPREHENSIVE KPI CARDS GRID - 4x2 Layout */}
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const isGrowthGood = metric.isPositive;
          
          // Color mapping for icon backgrounds
          const colorClasses = {
            blue: isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-100 text-blue-600',
            indigo: isDark ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-100 text-indigo-600',
            purple: isDark ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-100 text-purple-600',
            cyan: isDark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-100 text-cyan-600',
            orange: isDark ? 'bg-orange-500/10 text-orange-400' : 'bg-orange-100 text-orange-600',
            emerald: isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-600',
            rose: isDark ? 'bg-rose-500/10 text-rose-400' : 'bg-rose-100 text-rose-600',
            amber: isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-600',
          };

          return (
            <div 
              key={index} 
              className={`p-5 rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-default ${
                isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'
              }`}
            >
              {/* Card Header: Label + Icon */}
              <div className="flex justify-between items-start mb-3">
                <p className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {metric.label}
                </p>
                <div className={`p-2 rounded-lg ${colorClasses[metric.color]}`}>
                  <Icon size={16} />
                </div>
              </div>
              
              {/* Main Value */}
              <h2 className={`text-2xl font-black mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {metric.value}
              </h2>
              
              {/* Growth Indicator */}
              <div className="flex items-center gap-1.5">
                {isGrowthGood ? (
                  <TrendingUp size={14} className="text-emerald-500" />
                ) : (
                  <TrendingDown size={14} className="text-rose-500" />
                )}
                <span className={`text-xs font-bold ${
                  isGrowthGood ? 'text-emerald-500' : 'text-rose-500'
                }`}>
                  {metric.change} vs last month
                </span>
              </div>
            </div>
          );
        })}
      </main>

      {/* ADVANCED MULTI-CHART ANALYTICS SECTION */}
      <div className="mt-2">
        <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Detailed Analytics</h3>
        <AdvancedCharts isDark={isDark} />
      </div>

      {/* Chart & Activity Feed Layout - NOW LAZY LOADED WITH CLICK HANDLER RESTORED */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Chart Area (2 Columns) */}
        <div className="lg:col-span-2 h-full">
          <Suspense fallback={<LazyFallback isDark={isDark} />}>
            <RevenueChart 
              data={displayChartData} 
              isDark={isDark} 
              onPointClick={handlePointClick} // <-- INI DIHIDUPKAN LAGI
              isComparisonMode={isComparisonMode}
              className="flex-1"
            />
          </Suspense>
        </div>

        {/* Activity Feed (1 Column) */}
        <div className="lg:col-span-1">
          <Suspense fallback={<LazyFallback isDark={isDark} />}>
            <ActivityFeed 
              activities={activities} 
              isPaused={isPaused} 
              onTogglePause={togglePause} 
              onClear={clearAll}
              isDark={isDark} 
            />
          </Suspense>
        </div>
      </div>

      {/* User Distribution Map - NOW LAZY LOADED */}
      <div className="mt-6">
        <Suspense fallback={<LazyFallback isDark={isDark} />}>
          <UserMap isDark={isDark} />
        </Suspense>
      </div>

      {/* Chart Detail Modal */}
      <ChartDetailModal 
        isOpen={!!selectedPoint} 
        onClose={() => setSelectedPoint(null)} 
        data={selectedPoint}
        isDark={isDark}
      />

      {/* Print Preview Modal - WITH SAFETY CHECK */}
      {showPrintPreview && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm no-print">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 relative">
            <button 
              onClick={() => setShowPrintPreview(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
              aria-label="Close print preview"
            >
              <X size={20} />
            </button>
            
            {/* Render the print-optimized report component WITH DATA CHECK */}
            {filteredData && filteredData.length > 0 ? (
              <PrintReport data={filteredData} isDark={false} />
            ) : (
              <div className="p-8 text-center text-gray-500">No data available for report.</div>
            )}
            
            {/* Action buttons for the modal (hidden during actual printing) */}
            <div className="mt-6 flex justify-end gap-3 no-print">
              <button 
                onClick={() => setShowPrintPreview(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => window.print()}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 font-bold transition-colors shadow-sm"
              >
                Print Now
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default DashboardHome;