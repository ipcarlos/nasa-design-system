
import React from 'react';

interface Blip {
  angle: number; // 0-360 degrees
  distance: number; // 0-1 (0 is center, 1 is edge)
  size?: number;
  color?: string;
  opacity?: number;
}

interface RadarProps {
  size?: number;
  blips?: Blip[];
  showGrid?: boolean;
  scanSpeed?: number; // seconds per revolution
  className?: string;
}

export const Radar: React.FC<RadarProps> = ({
  size = 200,
  blips = [],
  showGrid = true,
  scanSpeed = 4,
  className = ''
}) => {
  const center = size / 2;
  const radius = (size - 4) / 2;

  return (
    <div 
      className={`relative rounded-full bg-slate-950 border border-slate-700 overflow-hidden shadow-inner ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label="Radar screen"
    >
      {/* Grid Lines */}
      {showGrid && (
        <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none opacity-30">
          <circle cx={center} cy={center} r={radius * 0.33} fill="none" stroke="currentColor" className="text-emerald-500" strokeWidth="1" />
          <circle cx={center} cy={center} r={radius * 0.66} fill="none" stroke="currentColor" className="text-emerald-500" strokeWidth="1" />
          <circle cx={center} cy={center} r={radius} fill="none" stroke="currentColor" className="text-emerald-500" strokeWidth="1" />
          <line x1={center} y1="0" x2={center} y2={size} stroke="currentColor" className="text-emerald-500" strokeWidth="1" />
          <line x1="0" y1={center} x2={size} y2={center} stroke="currentColor" className="text-emerald-500" strokeWidth="1" />
        </svg>
      )}

      {/* Blips */}
      {blips.map((blip, i) => {
        const r = blip.distance * radius;
        // Convert angle to radians and adjust so 0 is top ( -90 deg offset)
        const rad = (blip.angle - 90) * (Math.PI / 180);
        const x = center + r * Math.cos(rad);
        const y = center + r * Math.sin(rad);
        
        return (
          <div
            key={i}
            className={`absolute rounded-full ${blip.color || 'bg-rose-500'} animate-pulse shadow-[0_0_8px_currentColor]`}
            style={{
              left: x,
              top: y,
              width: blip.size || 6,
              height: blip.size || 6,
              opacity: blip.opacity || 0.8,
              transform: 'translate(-50%, -50%)',
            }}
          />
        );
      })}

      {/* Scanning Line */}
      <div 
        className="absolute inset-0 origin-center pointer-events-none"
        style={{ 
          background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(16, 185, 129, 0.4) 360deg)',
          animation: `spin ${scanSpeed}s linear infinite`
        }}
      />
      
      <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] pointer-events-none"></div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
