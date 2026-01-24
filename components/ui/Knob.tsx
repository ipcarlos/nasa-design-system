
import React, { useState, useRef, useEffect } from 'react';

interface KnobProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  size?: number;
  label?: string;
  className?: string;
}

export const Knob: React.FC<KnobProps> = ({ 
  value, 
  min = 0, 
  max = 100, 
  onChange, 
  size = 64, 
  label,
  className = '' 
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const startYRef = useRef<number>(0);
  const startValRef = useRef<number>(0);

  const range = max - min;
  const rotation = -135 + (value - min) / range * 270; // Map to -135deg to +135deg

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startYRef.current = e.clientY;
    startValRef.current = value;
    document.body.style.cursor = 'ns-resize';
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaY = startYRef.current - e.clientY;
      const sensitivity = 1; // value change per pixel
      const newValue = Math.min(Math.max(startValRef.current + deltaY * sensitivity, min), max);
      onChange(Math.round(newValue));
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      document.body.style.cursor = 'unset';
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, min, max, onChange]);

  return (
    <div className={`flex flex-col items-center gap-2 select-none ${className}`}>
      <div 
        className="relative rounded-full bg-slate-200 dark:bg-slate-800 shadow-md cursor-ns-resize border border-slate-300 dark:border-slate-700"
        style={{ width: size, height: size }}
        onMouseDown={handleMouseDown}
      >
        {/* Indicator Dot */}
        <div 
          className="absolute top-0 left-1/2 w-1.5 h-1/2 -ml-[3px] origin-bottom transform transition-transform duration-75"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
           <div className="w-full h-3 bg-indigo-500 rounded-full mt-1" />
        </div>
        
        {/* Tick marks decorative */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 100 100">
           <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="2 4" />
        </svg>
      </div>
      {label && <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">{label}</span>}
    </div>
  );
};
