// src/hooks/useCountUp.js
import { useState, useEffect, useRef } from 'react';

const useCountUp = (end, duration = 1500, suffix = '') => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const startTimeRef = useRef(null);

  // Cek apakah target angka punya desimal
  const hasDecimal = Number.isInteger(end) ? 0 : end.toString().split('.')[1]?.length || 1;

  useEffect(() => {
    countRef.current = 0;
    setCount(0);
    startTimeRef.current = null;

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = timestamp - startTimeRef.current;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function biar animasi natural (ease-out cubic)
      const easeOut = 1 - Math.pow(1 - percentage, 3);
      
      // Hitung nilai saat ini
      let currentVal = easeOut * end;
      
      // Jika punya desimal, gunakan toFixed. Jika tidak, gunakan Math.floor
      countRef.current = hasDecimal > 0 
        ? parseFloat(currentVal.toFixed(hasDecimal)) 
        : Math.floor(currentVal);
        
      setCount(countRef.current);

      if (percentage < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end); // Pastikan nilai akhir tepat
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, hasDecimal]);

  // Format output dengan koma/ribuan yang benar
  return `${count.toLocaleString('id-ID', { 
    minimumFractionDigits: hasDecimal, 
    maximumFractionDigits: hasDecimal 
  })}${suffix}`;
};

export default useCountUp;