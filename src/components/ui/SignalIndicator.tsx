
import React from 'react';

interface SignalIndicatorProps {
  level: number; // 0 to max
  max?: number;
  label?: string;
  className?: string;
  size?: 'sm' | 'md';
}

export const SignalIndicator: React.FC<SignalIndicatorProps> = ({ 
  level, 
  max = 4, 
  label,
  className = '',
  size = 'md'
}) => {
  const bars = Array.from({ length: max }, (_, i) => i + 1);

  // Calculate percentage of signal
  const percentage = (level / max) * 100;
  
  const getBarColor = (index: number) => {
    // If this bar index (0-based) is >= current level, it's inactive
    if (index >= level) return 'bg-slate-200 dark:bg-slate-800/50';
    
    // Active bar color based on overall signal strength
    if (percentage <= 25) return 'bg-rose-500';
    if (percentage <= 50) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const width = size === 'sm' ? 'w-1' : 'w-1.5';
  const gap = size === 'sm' ? 'gap-0.5' : 'gap-1';

  return (
    <div 
      className={`inline-flex flex-col ${className}`} 
      title={label || `Signal: ${level}/${max}`}
      role="meter"
      aria-valuenow={level}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
    >
      <div className={`flex items-end ${gap} h-full`}>
        {bars.map((_, index) => (
          <div
            key={index}
            className={`${width} rounded-sm transition-all duration-300 ${getBarColor(index)}`}
            style={{ 
              height: `${(index + 1) * (100 / max)}%`, 
              minHeight: '4px' 
            }}
          />
        ))}
      </div>
      {label && <span className="sr-only">{label}</span>}
    </div>
  );
};
