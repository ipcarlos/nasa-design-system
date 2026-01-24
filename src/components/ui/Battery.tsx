
import React from 'react';
import { Zap } from 'lucide-react';

interface BatteryProps {
  level: number; // 0-100
  charging?: boolean;
  className?: string;
  showLabel?: boolean;
}

export const Battery: React.FC<BatteryProps> = ({ 
  level, 
  charging = false, 
  className = '',
  showLabel = false
}) => {
  const clampedLevel = Math.min(Math.max(level, 0), 100);
  
  let color = 'bg-emerald-500';
  if (clampedLevel <= 20) color = 'bg-rose-500';
  else if (clampedLevel <= 50) color = 'bg-amber-500';

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className="relative w-12 h-6 border-2 border-slate-400 dark:border-slate-600 rounded-md p-0.5">
        {/* Terminal nub */}
        <div className="absolute -right-1.5 top-1.5 bottom-1.5 w-1 bg-slate-400 dark:bg-slate-600 rounded-r-sm" />
        
        {/* Fill */}
        <div 
          className={`h-full rounded-sm transition-all duration-500 ${color} ${charging ? 'animate-pulse' : ''}`}
          style={{ width: `${clampedLevel}%` }}
        />
        
        {/* Charging Icon Overlay */}
        {charging && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Zap size={14} className="text-white fill-white drop-shadow-md" />
          </div>
        )}
      </div>
      {showLabel && (
        <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
          {Math.round(clampedLevel)}%
        </span>
      )}
    </div>
  );
};
