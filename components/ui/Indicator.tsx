
import React from 'react';

interface IndicatorProps {
  status?: 'on' | 'off' | 'blink' | 'busy';
  color?: 'red' | 'green' | 'amber' | 'blue';
  label?: string;
  className?: string;
}

export const Indicator: React.FC<IndicatorProps> = ({ 
  status = 'on', 
  color = 'green', 
  label,
  className = '' 
}) => {
  const colorStyles = {
    red: 'bg-rose-500 shadow-rose-500/50',
    green: 'bg-emerald-500 shadow-emerald-500/50',
    amber: 'bg-amber-500 shadow-amber-500/50',
    blue: 'bg-cyan-500 shadow-cyan-500/50',
  };

  const statusStyles = {
    on: 'opacity-100 shadow-[0_0_8px_2px_currentColor]',
    off: 'opacity-30 shadow-none',
    blink: 'animate-pulse shadow-[0_0_8px_2px_currentColor]',
    busy: 'animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite] opacity-75',
  };

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className={`
        w-2.5 h-2.5 rounded-full transition-all duration-300
        ${colorStyles[color]}
        ${statusStyles[status]}
      `} />
      {label && (
        <span className="text-xs font-mono font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {label}
        </span>
      )}
    </div>
  );
};
