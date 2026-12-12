// src/hooks/useRealtimeData.js
import { useState, useEffect, useRef } from 'react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const useRealtimeData = (initialData, interval = 5000) => {
  const safeInitialData = Array.isArray(initialData) && initialData.length > 0 
    ? initialData 
    : [];

  const [data, setData] = useState(safeInitialData);
  const [isLive, setIsLive] = useState(true); 
  
  const dataRef = useRef(safeInitialData);

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  useEffect(() => {
    if (!isLive || dataRef.current.length === 0) return;

    const timer = setInterval(() => {
      try {
        const currentData = dataRef.current;
        const lastItem = currentData[currentData.length - 1];
        
        // 1. DETEKSI BULAN SAAT INI DARI DATA TERAKHIR
        let currentMonthIndex = 0;
        const lastLabel = lastItem.name || lastItem.month || lastItem.label || 'Dec';
        
        // Cari index bulan terakhir di array MONTHS
        const foundIndex = MONTHS.findIndex(m => m.toLowerCase() === lastLabel.toLowerCase());
        if (foundIndex !== -1) {
          currentMonthIndex = foundIndex;
        }

        // 2. HITUNG BULAN BERIKUTNYA (ROTASI 0-11)
        const nextMonthIndex = (currentMonthIndex + 1) % 12;
        const nextMonthName = MONTHS[nextMonthIndex];

        // 3. FLUKTUASI REALISTIS
        const fluctuation = (val) => Math.max(0, Math.floor(val * (0.85 + Math.random() * 0.3)));
        
        const newItem = {
          ...lastItem, // Keep all original properties
          
          // UPDATE NAMA BULAN KE YANG BARU
          name: nextMonthName,
          month: nextMonthName,
          label: nextMonthName,
          
          revenue: fluctuation(lastItem.revenue || 0),
          profit: fluctuation(lastItem.profit || 0),
          users: Math.max(0, Math.floor((lastItem.users || 1000) * (0.9 + Math.random() * 0.2))),
        };

        // SHIFT DATA: Remove first, add new at end
        const newData = [...currentData.slice(1), newItem];
        setData(newData);
        
      } catch (error) {
        console.error(" Live Data Error:", error);
      }
      
    }, interval);

    return () => clearInterval(timer);
  }, [isLive, interval]);

  const toggleLive = () => setIsLive(prev => !prev);

  return { data, isLive, toggleLive };
};

export default useRealtimeData;