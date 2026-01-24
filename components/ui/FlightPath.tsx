
import React from 'react';

interface Waypoint {
  x: number; // 0-100
  y: number; // 0-100
  label?: string;
  status?: 'completed' | 'current' | 'pending';
}

interface FlightPathProps {
  waypoints: Waypoint[];
  currentPosition?: number; // 0-100 along the path
  width?: number;
  height?: number;
  className?: string;
  showLabels?: boolean;
}

export const FlightPath: React.FC<FlightPathProps> = ({
  waypoints,
  currentPosition = 0,
  width = 300,
  height = 150,
  className = '',
  showLabels = true
}) => {
  if (waypoints.length < 2) return null;

  // Generate smooth path through waypoints
  const generatePath = () => {
    const points = waypoints.map(wp => ({
      x: (wp.x / 100) * width,
      y: (wp.y / 100) * height
    }));
    
    let d = `M ${points[0].x} ${points[0].y}`;
    
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const cpX = (prev.x + curr.x) / 2;
      d += ` Q ${prev.x + (curr.x - prev.x) * 0.5} ${prev.y}, ${cpX} ${(prev.y + curr.y) / 2}`;
      d += ` T ${curr.x} ${curr.y}`;
    }
    
    return d;
  };

  // Calculate current vessel position on path
  const getPositionOnPath = () => {
    const totalLength = waypoints.length - 1;
    const progress = (currentPosition / 100) * totalLength;
    const segmentIndex = Math.floor(progress);
    const segmentProgress = progress - segmentIndex;
    
    if (segmentIndex >= waypoints.length - 1) {
      const last = waypoints[waypoints.length - 1];
      return { x: (last.x / 100) * width, y: (last.y / 100) * height };
    }
    
    const start = waypoints[segmentIndex];
    const end = waypoints[segmentIndex + 1];
    
    return {
      x: ((start.x + (end.x - start.x) * segmentProgress) / 100) * width,
      y: ((start.y + (end.y - start.y) * segmentProgress) / 100) * height
    };
  };

  const vesselPos = getPositionOnPath();
  const pathD = generatePath();

  return (
    <svg 
      width={width} 
      height={height}
      className={`bg-slate-900/50 rounded-lg border border-slate-800 ${className}`}
      role="img"
      aria-label="Flight path visualization"
    >
      {/* Grid background */}
      <defs>
        <pattern id="flightGrid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-800/50" />
        </pattern>
      </defs>
      <rect width={width} height={height} fill="url(#flightGrid)" rx="8" />
      
      {/* Path line (background) */}
      <path
        d={pathD}
        fill="none"
        strokeWidth="2"
        strokeDasharray="6 4"
        className="stroke-slate-700"
      />
      
      {/* Path line (progress) */}
      <path
        d={pathD}
        fill="none"
        strokeWidth="3"
        className="stroke-cyan-500"
        strokeDasharray={`${(currentPosition / 100) * 500} 1000`}
        strokeLinecap="round"
      />
      
      {/* Waypoints */}
      {waypoints.map((wp, index) => {
        const x = (wp.x / 100) * width;
        const y = (wp.y / 100) * height;
        
        const statusColors = {
          completed: 'fill-emerald-500 stroke-emerald-400',
          current: 'fill-cyan-500 stroke-cyan-400',
          pending: 'fill-slate-600 stroke-slate-500'
        };
        
        const status = wp.status || 'pending';
        
        return (
          <g key={index}>
            <circle
              cx={x}
              cy={y}
              r={6}
              strokeWidth="2"
              className={statusColors[status]}
            />
            {showLabels && wp.label && (
              <text
                x={x}
                y={y - 12}
                textAnchor="middle"
                className="fill-current text-slate-400 text-[10px] font-mono"
              >
                {wp.label}
              </text>
            )}
          </g>
        );
      })}
      
      {/* Current vessel */}
      <g className="transition-all duration-300">
        <circle
          cx={vesselPos.x}
          cy={vesselPos.y}
          r={10}
          className="fill-cyan-500/20 animate-ping"
        />
        <circle
          cx={vesselPos.x}
          cy={vesselPos.y}
          r={5}
          className="fill-cyan-500 stroke-white stroke-2"
        />
      </g>
    </svg>
  );
};
