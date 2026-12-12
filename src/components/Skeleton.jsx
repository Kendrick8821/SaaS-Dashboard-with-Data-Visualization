// src/components/Skeleton.jsx
const Skeleton = ({ className = '' }) => {
  return (
    <div className={`rounded-md bg-gray-700/30 skeleton-shimmer ${className}`} />
  );
};

export default Skeleton;