
import React from 'react';

interface CompassProps {
  heading: number; // 0-360
  size?: number;
  className?: string;
}

export const Compass: React.FC<CompassProps> = ({ heading, size = 64, className = '' }) => {
  return (
    <div 
      className={`relative rounded-full bg-slate-100 dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 shadow-inner flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Cardinals */}
      <span className="absolute top-1 text-[8px] font-bold text-slate-400">N</span>
      <span className="absolute bottom-1 text-[8px] font-bold text-slate-400">S</span>
      <span className="absolute left-1 text-[8px] font-bold text-slate-400">W</span>
      <span className="absolute right-1 text-[8px] font-bold text-slate-400">E</span>

      {/* Needle */}
      <div 
        className="w-1 h-full absolute transition-transform duration-500 ease-out"
        style={{ transform: `rotate(${heading}deg)` }}
      >
        <div className="w-full h-1/2 bg-rose-500 rounded-t-full shadow-sm" />
        <div className="w-full h-1/2 bg-slate-300 dark:bg-slate-600 rounded-b-full" />
      </div>
      
      {/* Center cap */}
      <div className="absolute w-2 h-2 bg-white dark:bg-slate-800 rounded-full border border-slate-300 dark:border-slate-600 z-10" />
    </div>
  );
};
