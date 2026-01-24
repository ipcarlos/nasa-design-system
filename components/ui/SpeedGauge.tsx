
import React from 'react';

interface SpeedGaugeProps {
  value: number;
  max?: number;
  label?: string;
  unit?: string;
  size?: number;
  className?: string;
  showTicks?: boolean;
}

export const SpeedGauge: React.FC<SpeedGaugeProps> = ({
  value,
  max = 100,
  label = 'Speed',
  unit = 'km/s',
  size = 180,
  className = '',
  showTicks = true
}) => {
  const clampedValue = Math.min(Math.max(value, 0), max);
  const percentage = (clampedValue / max) * 100;
  
  // Gauge goes from -135 to 135 degrees (270 degree arc)
  const minAngle = -135;
  const maxAngle = 135;
  const angleRange = maxAngle - minAngle;
  const needleAngle = minAngle + (percentage / 100) * angleRange;
  
  // Color based on value
  let gaugeColor = 'text-emerald-500';
  if (percentage > 80) gaugeColor = 'text-rose-500';
  else if (percentage > 60) gaugeColor = 'text-amber-500';
  
  const tickCount = 10;
  const ticks = Array.from({ length: tickCount + 1 }, (_, i) => i);

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <svg 
        width={size} 
        height={size * 0.7} 
        viewBox="0 0 180 126"
        className="overflow-visible"
      >
        {/* Background arc */}
        <path
          d="M 20 110 A 70 70 0 1 1 160 110"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          className="text-slate-200 dark:text-slate-800"
        />
        
        {/* Value arc */}
        <path
          d="M 20 110 A 70 70 0 1 1 160 110"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          className={gaugeColor}
          strokeDasharray={`${(percentage / 100) * 220} 220`}
          style={{ transition: 'stroke-dasharray 0.5s ease-out' }}
        />
        
        {/* Tick marks */}
        {showTicks && ticks.map((i) => {
          const tickAngle = minAngle + (i / tickCount) * angleRange;
          const radians = (tickAngle * Math.PI) / 180;
          const innerRadius = 52;
          const outerRadius = 58;
          const x1 = 90 + innerRadius * Math.cos(radians);
          const y1 = 110 + innerRadius * Math.sin(radians);
          const x2 = 90 + outerRadius * Math.cos(radians);
          const y2 = 110 + outerRadius * Math.sin(radians);
          
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="2"
              className="text-slate-400 dark:text-slate-600"
            />
          );
        })}
        
        {/* Needle */}
        <g 
          transform={`rotate(${needleAngle} 90 110)`}
          style={{ transition: 'transform 0.5s ease-out' }}
        >
          <line
            x1="90"
            y1="110"
            x2="90"
            y2="50"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className={gaugeColor}
          />
          <circle
            cx="90"
            cy="110"
            r="8"
            fill="currentColor"
            className="text-slate-700 dark:text-slate-300"
          />
        </g>
      </svg>
      
      {/* Value display */}
      <div className="absolute bottom-0 text-center">
        <span className={`text-2xl font-bold font-mono ${gaugeColor}`}>
          {Math.round(clampedValue).toLocaleString()}
        </span>
        <span className="text-xs text-slate-500 ml-1">{unit}</span>
      </div>
      
      {/* Label */}
      {label && (
        <span className="mt-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
          {label}
        </span>
      )}
    </div>
  );
};
