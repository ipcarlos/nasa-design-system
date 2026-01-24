
import React from 'react';

interface HeatMapCell {
  value: number; // 0-100
  label?: string;
}

interface HeatMapProps {
  data: HeatMapCell[][];
  cellSize?: number;
  gap?: number;
  showValues?: boolean;
  className?: string;
  minColor?: string;
  maxColor?: string;
  title?: string;
}

export const HeatMap: React.FC<HeatMapProps> = ({
  data,
  cellSize = 40,
  gap = 2,
  showValues = false,
  className = '',
  title
}) => {
  if (!data.length || !data[0].length) return null;

  const rows = data.length;
  const cols = data[0].length;
  const width = cols * (cellSize + gap) - gap;
  const height = rows * (cellSize + gap) - gap;

  const getColor = (value: number) => {
    const v = Math.min(Math.max(value, 0), 100);
    
    if (v < 20) return 'fill-blue-600';
    if (v < 40) return 'fill-cyan-500';
    if (v < 60) return 'fill-emerald-500';
    if (v < 80) return 'fill-amber-500';
    return 'fill-rose-500';
  };

  const getOpacity = (value: number) => {
    return 0.3 + (value / 100) * 0.7;
  };

  return (
    <div className={`inline-flex flex-col ${className}`}>
      {title && (
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
          {title}
        </span>
      )}
      <svg 
        width={width} 
        height={height}
        role="img"
        aria-label={title || "Heat map visualization"}
      >
        {data.map((row, rowIndex) => (
          row.map((cell, colIndex) => {
            const x = colIndex * (cellSize + gap);
            const y = rowIndex * (cellSize + gap);
            
            return (
              <g key={`${rowIndex}-${colIndex}`}>
                <rect
                  x={x}
                  y={y}
                  width={cellSize}
                  height={cellSize}
                  rx={4}
                  className={`${getColor(cell.value)} transition-all duration-300`}
                  style={{ opacity: getOpacity(cell.value) }}
                />
                {showValues && (
                  <text
                    x={x + cellSize / 2}
                    y={y + cellSize / 2 + 4}
                    textAnchor="middle"
                    className="fill-current text-white text-[10px] font-mono font-bold"
                  >
                    {cell.label || Math.round(cell.value)}
                  </text>
                )}
              </g>
            );
          })
        ))}
      </svg>
      
      {/* Legend */}
      <div className="flex items-center gap-1 mt-3">
        <span className="text-[10px] text-slate-500">Low</span>
        <div className="flex gap-0.5">
          {['bg-blue-600', 'bg-cyan-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500'].map((color, i) => (
            <div key={i} className={`w-4 h-2 rounded-sm ${color}`} style={{ opacity: 0.3 + i * 0.175 }} />
          ))}
        </div>
        <span className="text-[10px] text-slate-500">High</span>
      </div>
    </div>
  );
};
