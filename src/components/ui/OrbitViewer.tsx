
import React from 'react';

interface OrbitViewerProps {
  progress?: number; // 0-100 position along orbit
  planetColor?: string;
  orbitColor?: string;
  satelliteColor?: string;
  size?: number;
  className?: string;
}

export const OrbitViewer: React.FC<OrbitViewerProps> = ({
  progress = 25,
  planetColor = 'text-indigo-500',
  orbitColor = 'text-slate-300 dark:text-slate-700',
  satelliteColor = 'text-white',
  size = 200,
  className = ''
}) => {
  // Ellipse parameters
  const rx = size * 0.4;
  const ry = size * 0.15;
  const cx = size / 2;
  const cy = size / 2;

  // Calculate satellite position
  // Adjust progress so 0 starts at "front" or specific point if needed
  const angle = (progress / 100) * 2 * Math.PI;
  const satX = cx + rx * Math.cos(angle);
  const satY = cy + ry * Math.sin(angle);
  
  // Z-index simulation: if sin(angle) > 0, it's "in front" (lower half of screen circle), else "behind"
  const isFront = Math.sin(angle) > 0;

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      
      {/* Background Orbit Arc (Back Half) */}
      {!isFront && (
         <div 
           className={`absolute w-3 h-3 rounded-full shadow-sm z-0 ${satelliteColor} bg-current transition-all duration-300`}
           style={{ left: satX, top: satY, transform: 'translate(-50%, -50%) scale(0.8)' }}
         />
      )}

      {/* Orbit Path */}
      <svg width={size} height={size} className="absolute inset-0 pointer-events-none">
        <ellipse 
          cx={cx} 
          cy={cy} 
          rx={rx} 
          ry={ry} 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          className={`${orbitColor} opacity-50`}
        />
      </svg>

      {/* Planet (Center) */}
      <div 
        className={`relative z-10 rounded-full shadow-2xl ${planetColor} bg-current flex items-center justify-center`}
        style={{ width: size * 0.25, height: size * 0.25 }}
      >
        <div className="w-full h-full rounded-full bg-gradient-to-br from-white/20 to-black/20" />
      </div>

      {/* Satellite (Front Half) */}
      {isFront && (
         <div 
           className={`absolute w-4 h-4 rounded-full shadow-lg z-20 ${satelliteColor} bg-current transition-all duration-300 border-2 border-slate-900`}
           style={{ left: satX, top: satY, transform: 'translate(-50%, -50%)' }}
         />
      )}
    </div>
  );
};
