
import React from 'react';

interface ThrottleProps {
  value: number; // 0-100
  onChange: (value: number) => void;
  label?: string;
  height?: string;
  disabled?: boolean;
  className?: string;
}

export const Throttle: React.FC<ThrottleProps> = ({
  value,
  onChange,
  label,
  height = '200px',
  disabled = false,
  className = ''
}) => {
  const handleDrag = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    // Calculate percentage from bottom (100% at top, 0% at bottom)
    const relativeY = Math.min(Math.max(rect.bottom - clientY, 0), rect.height);
    const percentage = Math.round((relativeY / rect.height) * 100);
    
    onChange(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.buttons === 1) handleDrag(e);
  };

  return (
    <div className={`inline-flex flex-col items-center gap-3 ${className}`}>
      <div 
        className={`
          relative w-16 bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-ns-resize'}
        `}
        style={{ height }}
        onMouseDown={handleDrag}
        onMouseMove={handleMouseMove}
        onTouchMove={handleDrag}
        onTouchStart={handleDrag}
      >
        {/* Ticks */}
        <div className="absolute right-0 top-0 bottom-0 w-4 flex flex-col justify-between py-2 pr-1 opacity-40 pointer-events-none">
          {Array.from({ length: 11 }).map((_, i) => (
            <div key={i} className={`h-px bg-slate-900 dark:bg-white ${i % 5 === 0 ? 'w-3' : 'w-1.5'} self-end`} />
          ))}
        </div>

        {/* Fill Level */}
        <div 
          className="absolute bottom-0 left-0 right-0 bg-indigo-500/20 transition-all duration-75 ease-linear pointer-events-none"
          style={{ height: `${value}%` }}
        />

        {/* Handle */}
        <div 
          className="absolute left-1 right-5 h-8 bg-slate-100 dark:bg-slate-700 rounded border border-slate-300 dark:border-slate-600 shadow-md flex items-center justify-center transition-all duration-75 ease-linear group"
          style={{ bottom: `calc(${value}% - 16px)` }}
        >
           <div className="w-8 h-1 bg-slate-300 dark:bg-slate-500 rounded-full"></div>
           <div className="absolute -left-8 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-xs px-1 rounded">
             {value}%
           </div>
        </div>
      </div>
      
      {label && (
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 select-none">
          {label}
        </span>
      )}
    </div>
  );
};
