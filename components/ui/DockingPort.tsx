
import React from 'react';

interface DockingPortProps {
  alignmentX?: number; // -100 to 100
  alignmentY?: number; // -100 to 100
  distance?: number; // 0 to 100
  status?: 'approaching' | 'aligned' | 'docked' | 'error';
  size?: number;
  className?: string;
}

export const DockingPort: React.FC<DockingPortProps> = ({
  alignmentX = 0,
  alignmentY = 0,
  distance = 50,
  status = 'approaching',
  size = 200,
  className = ''
}) => {
  // Clamp values
  const x = Math.min(Math.max(alignmentX, -100), 100);
  const y = Math.min(Math.max(alignmentY, -100), 100);
  const dist = Math.min(Math.max(distance, 0), 100);
  
  // Calculate position for the vessel indicator
  const centerX = size / 2;
  const centerY = size / 2;
  const maxOffset = (size / 2) - 20;
  const vesselX = centerX + (x / 100) * maxOffset;
  const vesselY = centerY + (y / 100) * maxOffset;
  
  // Status colors
  const statusConfig = {
    approaching: { color: 'text-cyan-500', label: 'APPROACHING' },
    aligned: { color: 'text-emerald-500', label: 'ALIGNED' },
    docked: { color: 'text-emerald-400', label: 'DOCKED' },
    error: { color: 'text-rose-500', label: 'ERROR' }
  };
  
  const { color, label } = statusConfig[status];
  
  // Crosshair opacity based on distance
  const crosshairOpacity = dist < 30 ? 1 : 0.5;

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <svg 
        width={size} 
        height={size}
        className="bg-slate-950 rounded-lg border border-slate-800"
        role="img"
        aria-label={`Docking port display - ${label}`}
      >
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-800" />
          </pattern>
        </defs>
        <rect width={size} height={size} fill="url(#grid)" />
        
        {/* Concentric circles */}
        {[0.25, 0.5, 0.75].map((ratio, i) => (
          <circle
            key={i}
            cx={centerX}
            cy={centerY}
            r={maxOffset * ratio}
            fill="none"
            strokeWidth="1"
            className="stroke-slate-700"
            strokeDasharray="4 4"
          />
        ))}
        
        {/* Crosshairs */}
        <g style={{ opacity: crosshairOpacity }}>
          <line 
            x1={centerX} y1={10} 
            x2={centerX} y2={size - 10} 
            strokeWidth="1" 
            className={color}
          />
          <line 
            x1={10} y1={centerY} 
            x2={size - 10} y2={centerY} 
            strokeWidth="1" 
            className={color}
          />
          
          {/* Center target */}
          <circle
            cx={centerX}
            cy={centerY}
            r={8}
            fill="none"
            strokeWidth="2"
            className={`${color} ${status === 'aligned' || status === 'docked' ? 'animate-pulse' : ''}`}
          />
        </g>
        
        {/* Vessel indicator */}
        <g className="transition-transform duration-300">
          <circle
            cx={vesselX}
            cy={vesselY}
            r={Math.max(6, 12 - dist / 10)}
            className={`fill-current ${color}`}
          />
          <circle
            cx={vesselX}
            cy={vesselY}
            r={Math.max(10, 18 - dist / 8)}
            fill="none"
            strokeWidth="2"
            className={`${color} opacity-50`}
          />
        </g>
        
        {/* Distance indicator */}
        <text
          x={size - 8}
          y={size - 8}
          textAnchor="end"
          className="fill-current text-slate-500 text-[10px] font-mono"
        >
          {dist.toFixed(0)}m
        </text>
      </svg>
      
      {/* Status label */}
      <div className={`mt-2 text-xs font-bold tracking-wider ${color}`}>
        {label}
      </div>
    </div>
  );
};
