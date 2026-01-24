
import React from 'react';

interface HexCell {
  id: string;
  value?: number;
  status?: 'active' | 'inactive' | 'warning' | 'error';
  label?: string;
}

interface HexGridProps {
  cells: HexCell[];
  rows?: number;
  cols?: number;
  size?: number;
  className?: string;
  onCellClick?: (cell: HexCell) => void;
}

const Hexagon: React.FC<{
  cell: HexCell;
  size: number;
  onClick?: () => void;
}> = ({ cell, size, onClick }) => {
  const statusColors = {
    active: 'fill-emerald-500/20 stroke-emerald-500',
    inactive: 'fill-slate-500/10 stroke-slate-500',
    warning: 'fill-amber-500/20 stroke-amber-500',
    error: 'fill-rose-500/20 stroke-rose-500'
  };
  
  const status = cell.status || 'inactive';
  const colorClass = statusColors[status];
  
  // Pointy-top hexagon points
  const points = [
    [size * 0.5, 0],
    [size, size * 0.25],
    [size, size * 0.75],
    [size * 0.5, size],
    [0, size * 0.75],
    [0, size * 0.25]
  ].map(p => p.join(',')).join(' ');

  return (
    <g 
      onClick={onClick}
      className={`cursor-pointer transition-all hover:opacity-80 ${onClick ? 'hover:scale-105' : ''}`}
      style={{ transformOrigin: 'center' }}
    >
      <polygon
        points={points}
        className={`${colorClass} stroke-2 transition-colors`}
      />
      {cell.label && (
        <text
          x={size * 0.5}
          y={size * 0.55}
          textAnchor="middle"
          className="fill-current text-slate-700 dark:text-slate-300 text-[10px] font-mono font-bold"
        >
          {cell.label}
        </text>
      )}
      {cell.value !== undefined && !cell.label && (
        <text
          x={size * 0.5}
          y={size * 0.55}
          textAnchor="middle"
          className="fill-current text-slate-700 dark:text-slate-300 text-[10px] font-mono"
        >
          {cell.value}
        </text>
      )}
    </g>
  );
};

export const HexGrid: React.FC<HexGridProps> = ({
  cells,
  rows = 3,
  cols = 5,
  size = 40,
  className = '',
  onCellClick
}) => {
  const hexWidth = size;
  const hexHeight = size;
  const horizontalSpacing = hexWidth * 0.75;
  const verticalSpacing = hexHeight * 0.86;
  
  const svgWidth = cols * horizontalSpacing + hexWidth * 0.25 + 4;
  const svgHeight = rows * verticalSpacing + hexHeight * 0.5 + 4;

  return (
    <svg 
      width={svgWidth} 
      height={svgHeight} 
      className={className}
      role="img"
      aria-label="Hexagonal grid display"
    >
      {cells.slice(0, rows * cols).map((cell, index) => {
        const row = Math.floor(index / cols);
        const col = index % cols;
        const xOffset = row % 2 === 1 ? horizontalSpacing * 0.5 : 0;
        const x = col * horizontalSpacing + xOffset + 2;
        const y = row * verticalSpacing + 2;
        
        return (
          <g key={cell.id} transform={`translate(${x}, ${y})`}>
            <Hexagon 
              cell={cell} 
              size={size}
              onClick={onCellClick ? () => onCellClick(cell) : undefined}
            />
          </g>
        );
      })}
    </svg>
  );
};
