
import React, { useState, useEffect } from 'react';

interface DataPoint {
  timestamp: string;
  value: number;
  unit?: string;
}

interface DataStreamProps {
  data: DataPoint[];
  label?: string;
  maxPoints?: number;
  height?: number;
  width?: number;
  className?: string;
  showGrid?: boolean;
  color?: string;
  autoScroll?: boolean;
}

export const DataStream: React.FC<DataStreamProps> = ({
  data,
  label,
  maxPoints = 20,
  height = 100,
  width = 300,
  className = '',
  showGrid = true,
  color = 'stroke-cyan-500',
  autoScroll = true
}) => {
  const [displayData, setDisplayData] = useState<DataPoint[]>([]);

  useEffect(() => {
    if (autoScroll) {
      setDisplayData(data.slice(-maxPoints));
    } else {
      setDisplayData(data.slice(0, maxPoints));
    }
  }, [data, maxPoints, autoScroll]);

  if (!displayData.length) {
    return (
      <div 
        className={`flex items-center justify-center bg-slate-900/50 rounded-lg border border-slate-800 ${className}`}
        style={{ width, height }}
      >
        <span className="text-slate-500 text-sm">No data</span>
      </div>
    );
  }

  const padding = { top: 10, right: 10, bottom: 20, left: 40 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const values = displayData.map(d => d.value);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const valueRange = maxValue - minValue || 1;

  const getX = (index: number) => 
    padding.left + (index / (displayData.length - 1 || 1)) * chartWidth;
  
  const getY = (value: number) => 
    padding.top + chartHeight - ((value - minValue) / valueRange) * chartHeight;

  // Generate path
  const pathD = displayData
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.value)}`)
    .join(' ');

  // Generate area path
  const areaD = `${pathD} L ${getX(displayData.length - 1)} ${padding.top + chartHeight} L ${padding.left} ${padding.top + chartHeight} Z`;

  const lastPoint = displayData[displayData.length - 1];

  return (
    <div className={`inline-flex flex-col ${className}`}>
      {label && (
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            {label}
          </span>
          <span className="text-sm font-mono font-bold text-slate-300">
            {lastPoint.value.toFixed(1)}{lastPoint.unit ? ` ${lastPoint.unit}` : ''}
          </span>
        </div>
      )}
      
      <svg 
        width={width} 
        height={height}
        className="bg-slate-900/50 rounded-lg border border-slate-800"
        role="img"
        aria-label={label || "Data stream visualization"}
      >
        {/* Grid */}
        {showGrid && (
          <g className="text-slate-800">
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
              <line
                key={i}
                x1={padding.left}
                y1={padding.top + chartHeight * ratio}
                x2={width - padding.right}
                y2={padding.top + chartHeight * ratio}
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            ))}
          </g>
        )}
        
        {/* Area fill */}
        <path
          d={areaD}
          className={`${color.replace('stroke-', 'fill-')} opacity-10`}
        />
        
        {/* Line */}
        <path
          d={pathD}
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={color}
        />
        
        {/* Data points */}
        {displayData.map((d, i) => (
          <circle
            key={i}
            cx={getX(i)}
            cy={getY(d.value)}
            r={i === displayData.length - 1 ? 4 : 2}
            className={`${color.replace('stroke-', 'fill-')} ${
              i === displayData.length - 1 ? 'animate-pulse' : ''
            }`}
          />
        ))}
        
        {/* Y-axis labels */}
        <text
          x={padding.left - 5}
          y={padding.top + 4}
          textAnchor="end"
          className="fill-current text-slate-500 text-[9px] font-mono"
        >
          {maxValue.toFixed(0)}
        </text>
        <text
          x={padding.left - 5}
          y={padding.top + chartHeight}
          textAnchor="end"
          className="fill-current text-slate-500 text-[9px] font-mono"
        >
          {minValue.toFixed(0)}
        </text>
        
        {/* Timestamp */}
        <text
          x={width - padding.right}
          y={height - 4}
          textAnchor="end"
          className="fill-current text-slate-600 text-[8px] font-mono"
        >
          {lastPoint.timestamp}
        </text>
      </svg>
    </div>
  );
};
