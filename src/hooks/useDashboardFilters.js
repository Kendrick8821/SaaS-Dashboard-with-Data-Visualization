// src/hooks/useDashboardFilters.js
import { useState, useMemo } from 'react';

// Mock data for filter options
const FILTER_OPTIONS = {
  countries: ['All', 'Indonesia', 'Singapore', 'United States', 'United Kingdom', 'Japan', 'Australia'],
  products: ['All', 'Website Redesign', 'Mobile App Q3', 'Marketing Campaign'],
  customerTypes: ['All', 'Enterprise', 'Pro', 'Starter', 'Free'],
  channels: ['All', 'Organic', 'Paid Ads', 'Referral', 'Direct', 'Social'],
  devices: ['All', 'Desktop', 'Mobile', 'Tablet'],
};

const DATE_RANGES = [
  { label: 'Today', value: 'today' },
  { label: 'Last 7 Days', value: '7d' },
  { label: 'Last 30 Days', value: '30d' },
  { label: 'This Month', value: 'this_month' },
  { label: 'Last Month', value: 'last_month' },
  { label: 'Custom Range', value: 'custom' },
];

/**
 * Hook to manage dashboard filters and generate filtered data
 */
const useDashboardFilters = (rawData) => {
  const [dateRange, setDateRange] = useState('30d');
  const [country, setCountry] = useState('All');
  const [product, setProduct] = useState('All');
  const [customerType, setCustomerType] = useState('All');
  const [channel, setChannel] = useState('All');
  const [device, setDevice] = useState('All');
  const [customDateStart, setCustomDateStart] = useState('');
  const [customDateEnd, setCustomDateEnd] = useState('');

  // Apply all filters to raw data
  const filteredData = useMemo(() => {
    if (!rawData || rawData.length === 0) return [];
    
    let result = [...rawData];
    
    // Simulate filtering logic (in real app, this would query API or filter actual dataset)
    // For demo, we randomly reduce data based on active filters to show visual change
    const activeFiltersCount = [country, product, customerType, channel, device].filter(f => f !== 'All').length;
    
    if (activeFiltersCount > 0) {
      // Reduce data proportionally to number of active filters
      const reductionFactor = Math.max(0.3, 1 - (activeFiltersCount * 0.15));
      result = result.map(item => ({
        ...item,
        revenue: Math.floor((item.revenue || 0) * reductionFactor),
        users: Math.floor((item.users || 0) * reductionFactor),
        profit: Math.floor((item.profit || 0) * reductionFactor),
      }));
    }

    // Handle date range simulation
    if (dateRange === '7d') result = result.slice(-7);
    else if (dateRange === '30d') result = result.slice(-30);
    else if (dateRange === 'this_month') result = result.slice(-30);
    else if (dateRange === 'last_month') result = result.slice(-60, -30);
    else if (dateRange === 'today') result = result.slice(-1);

    return result;
  }, [rawData, dateRange, country, product, customerType, channel, device]);

  // Reset all filters
  const resetFilters = () => {
    setDateRange('30d');
    setCountry('All');
    setProduct('All');
    setCustomerType('All');
    setChannel('All');
    setDevice('All');
    setCustomDateStart('');
    setCustomDateEnd('');
  };

  // Check if any non-default filter is active
  const hasActiveFilters = 
    dateRange !== '30d' || 
    country !== 'All' || 
    product !== 'All' || 
    customerType !== 'All' || 
    channel !== 'All' || 
    device !== 'All';

  return {
    filters: { dateRange, country, product, customerType, channel, device, customDateStart, customDateEnd },
    setFilters: { setDateRange, setCountry, setProduct, setCustomerType, setChannel, setDevice, setCustomDateStart, setCustomDateEnd },
    filteredData,
    resetFilters,
    hasActiveFilters,
    options: FILTER_OPTIONS,
    dateRanges: DATE_RANGES,
  };
};

export default useDashboardFilters;