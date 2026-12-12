// src/components/UserMap.jsx
import { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from "react-simple-maps";
import { MapPin, Users, DollarSign } from 'lucide-react';

// Dummy data distribusion user per country/region
const geoData = [
  { id: 'ID', name: 'Indonesia', users: 450, revenue: 8500, coords: [113.9213, -0.7893] },
  { id: 'US', name: 'United States', users: 320, revenue: 12000, coords: [-95.7129, 37.0902] },
  { id: 'SG', name: 'Singapore', users: 180, revenue: 6200, coords: [103.8198, 1.3521] },
  { id: 'AU', name: 'Australia', users: 120, revenue: 4100, coords: [133.7751, -25.2744] },
  { id: 'GB', name: 'United Kingdom', users: 95, revenue: 3800, coords: [-3.4359, 55.3781] },
  { id: 'JP', name: 'Japan', users: 75, revenue: 2900, coords: [138.2529, 36.2048] },
];

const UserMap = ({ isDark }) => {
  const [tooltip, setTooltip] = useState(null);
  const [position, setPosition] = useState({ coordinates: [10, 0], zoom: 1 });

  const handleZoomIn = () => {
    if (position.zoom >= 4) return;
    setPosition(pos => ({ ...pos, zoom: pos.zoom * 2 }));
  };

  const handleZoomOut = () => {
    if (position.zoom <= 1) return;
    setPosition(pos => ({ ...pos, zoom: pos.zoom / 2 }));
  };

  return (
    <div className={`p-6 rounded-xl border h-[400px] relative ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'}`}>
      <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>User Distribution</h3>
      
      {/* Zoom Controls */}
      <div className="absolute top-6 right-6 flex flex-col gap-2 z-10">
        <button onClick={handleZoomIn} className={`p-2 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}>+</button>
        <button onClick={handleZoomOut} className={`p-2 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}>-</button>
      </div>

      <ComposableMap projection="geoMercator" style={{ width: "100%", height: "100%" }}>
        <ZoomableGroup 
          center={position.coordinates} 
          zoom={position.zoom} 
          onMoveEnd={setPosition}
        >
          <Geographies geography="https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json">
            {({ geographies }) =>
              geographies.map(geo => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={isDark ? "#1f2937" : "#e5e7eb"}
                  stroke={isDark ? "#374151" : "#d1d5db"}
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { outline: "none", fill: isDark ? "#374151" : "#d1d5db" },
                    pressed: { outline: "none" }
                  }}
                />
              ))
            }
          </Geographies>

          {/* Markers for each region */}
          {geoData.map(({ id, name, users, revenue, coords }) => (
            <Marker key={id} coordinates={coords}>
              <circle 
                r={Math.sqrt(users) / 2} 
                fill="#3b82f6" 
                stroke="#fff" 
                strokeWidth={1}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setTooltip({ name, users, revenue, x: coords[0], y: coords[1] })}
                onMouseLeave={() => setTooltip(null)}
              />
            </Marker>
          ))}
        </ZoomableGroup>
      </ComposableMap>

      {/* Custom Tooltip */}
      {tooltip && (
        <div className={`absolute p-3 rounded-lg shadow-lg border text-xs pointer-events-none z-20 ${
          isDark ? 'bg-gray-900 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'
        }`}
        style={{ 
          left: '50%', 
          top: '50%', 
          transform: 'translate(-50%, -50%)' // Simplified positioning for demo
        }}>
          <p className="font-bold mb-1">{tooltip.name}</p>
          <div className="flex items-center gap-2 mb-1">
            <Users size={12} className="text-blue-500" />
            <span>{tooltip.users.toLocaleString()} Users</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign size={12} className="text-green-500" />
            <span>${tooltip.revenue.toLocaleString()} Revenue</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMap;