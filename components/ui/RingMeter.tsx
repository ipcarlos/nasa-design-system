
import React from 'react';

interface RingMeterProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
  variant?: 'single' | 'dual' | 'triple';
  secondaryValue?: number;
  tertiaryValue?: number;
}

export const RingMeter: React.FC<RingMeterProps> = ({
  value,
  max = 100,
  size = 120,
  strokeWidth = 8,
  label,
  showValue = true,
  className = '',
  variant = 'single',
  secondaryValue = 0,
  tertiaryValue = 0
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  const getOffset = (val: number) => {
    const percentage = Math.min(Math.max(val, 0), max) / max;
    return circumference - (percentage * circumference);
  };

  const getColor = (val: number, ring: number) => {
    const percentage = (val / max) * 100;
    if (ring === 0) {
      if (percentage > 80) return 'stroke-rose-500';
      if (percentage > 50) return 'stroke-amber-500';
      return 'stroke-emerald-500';
    }
    if (ring === 1) return 'stroke-cyan-500';
    return 'stroke-indigo-500';
  };

  const rings = [
    { value, offset: 0 },
    ...(variant !== 'single' ? [{ value: secondaryValue, offset: strokeWidth + 4 }] : []),
    ...(variant === 'triple' ? [{ value: tertiaryValue, offset: (strokeWidth + 4) * 2 }] : [])
  ];

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <svg 
        width={size} 
        height={size}
        className="transform -rotate-90"
        role="img"
        aria-label={`Ring meter showing ${value}${max ? ` of ${max}` : ''}`}
      >
        {rings.map((ring, index) => {
          const r = radius - ring.offset;
          const c = 2 * Math.PI * r;
          
          return (
            <g key={index}>
              {/* Background ring */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                strokeWidth={strokeWidth}
                className="stroke-slate-200 dark:stroke-slate-800"
              />
              {/* Value ring */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                className={`transition-all duration-500 ${getColor(ring.value, index)}`}
                strokeDasharray={c}
                strokeDashoffset={c - (Math.min(Math.max(ring.value, 0), max) / max) * c}
              />
            </g>
          );
        })}
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {showValue && (
          <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
            {Math.round(value)}
          </span>
        )}
        {label && (
          <span className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">
            {label}
          </span>
        )}
      </div>
    </div>
  );
};
