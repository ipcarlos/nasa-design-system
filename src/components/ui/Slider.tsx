import React from 'react';

interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
}

export const Slider: React.FC<SliderProps> = ({ label, value, min = 0, max = 100, className = '', ...props }) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between mb-2">
          <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{label}</label>
          <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400">{value}</span>
        </div>
      )}
      <div className="relative w-full h-6 flex items-center">
        {/* Track Background */}
        <div className="absolute w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
           {/* Filled Track */}
           <div 
             className="h-full bg-indigo-500" 
             style={{ width: `${percentage}%` }}
           />
        </div>
        
        {/* Input Range (Hidden but functional) */}
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          className="absolute w-full h-full opacity-0 cursor-pointer z-10"
          {...props}
        />

        {/* Custom Thumb (Visual) */}
        <div 
          className="absolute w-4 h-4 bg-white dark:bg-slate-900 border-2 border-indigo-500 rounded-full shadow-md pointer-events-none transition-transform active:scale-110"
          style={{ left: `calc(${percentage}% - 8px)` }}
        />
      </div>
    </div>
  );
};