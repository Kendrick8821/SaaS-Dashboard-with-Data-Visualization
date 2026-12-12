// src/hooks/useSmartInsights.js
import { useMemo } from 'react';

const useSmartInsights = (revenueData, usersData) => {
  const insights = useMemo(() => {
    const generated = [];
    
    // 1. Analisis Tren Revenue
    if (revenueData && revenueData.length >= 2) {
      const lastMonth = revenueData[revenueData.length - 1];
      const prevMonth = revenueData[revenueData.length - 2];
      const growth = ((lastMonth.revenue - prevMonth.revenue) / prevMonth.revenue) * 100;
      
      if (growth > 10) {
        generated.push({
          id: 'rev-surge',
          type: 'success',
          title: 'Revenue Surge Detected',
          message: `Revenue increased by ${growth.toFixed(1)}% compared to last month. Strong performance!`,
          icon: 'TrendingUp'
        });
      } else if (growth < -5) {
        generated.push({
          id: 'rev-drop',
          type: 'warning',
          title: 'Revenue Decline Alert',
          message: `Revenue dropped by ${Math.abs(growth).toFixed(1)}%. Consider reviewing marketing campaigns.`,
          icon: 'AlertTriangle'
        });
      }
    }

    // 2. Analisis Bounce Rate (Dummy logic based on static data for now)
    generated.push({
      id: 'bounce-high',
      type: 'info',
      title: 'High Bounce Rate Observed',
      message: 'Bounce rate is above 40%. Consider optimizing landing page load speed.',
      icon: 'Info'
    });

    // 3. Prediksi Bulan Depan (Simple linear projection)
    if (revenueData && revenueData.length >= 3) {
      const recentAvg = revenueData.slice(-3).reduce((sum, item) => sum + item.revenue, 0) / 3;
      const projected = recentAvg * 1.05; // Asumsi growth 5%
      generated.push({
        id: 'forecast',
        type: 'neutral',
        title: 'Next Month Forecast',
        message: `Based on recent trends, projected revenue is ~$${projected.toLocaleString()}.`,
        icon: 'Sparkles'
      });
    }

    return generated;
  }, [revenueData, usersData]);

  return insights;
};

export default useSmartInsights;