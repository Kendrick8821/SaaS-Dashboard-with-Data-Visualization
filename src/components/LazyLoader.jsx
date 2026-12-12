// src/components/LazyLoader.jsx
import { Suspense } from 'react';
import Skeleton from './Skeleton';

/**
 * Universal lazy loader wrapper with skeleton fallback
 * @param {React.ComponentType} Component - The component to lazy load
 * @param {Object} props - Props to pass to the component
 * @param {boolean} isDark - Dark mode state for skeleton styling
 */
const LazyLoader = ({ Component, props = {}, isDark = false }) => {
  return (
    <Suspense 
      fallback={
        <div className={`p-6 rounded-xl border h-full ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
          <Skeleton className="h-6 w-32 mb-6" />
          <Skeleton className="h-[calc(100%-2rem)] w-full" />
        </div>
      }
    >
      <Component {...props} />
    </Suspense>
  );
};

export default LazyLoader;