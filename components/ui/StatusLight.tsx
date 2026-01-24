
import React from 'react';

interface StatusLightProps {
  status: 'green' | 'yellow' | 'red' | 'off';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showAllLights?: boolean;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const StatusLight: React.FC<StatusLightProps> = ({
  status,
  size = 'md',
  label,
  showAllLights = true,
  className = '',
  orientation = 'vertical'
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  const containerSizeClasses = {
    sm: 'p-1 gap-1',
    md: 'p-1.5 gap-1.5',
    lg: 'p-2 gap-2'
  };

  const lights = showAllLights 
    ? ['red', 'yellow', 'green'] 
    : [status === 'off' ? 'off' : status];

  const getLightClass = (light: string) => {
    const isActive = status === light;
    const baseClass = sizeClasses[size];
    
    switch (light) {
      case 'red':
        return `${baseClass} ${isActive ? 'bg-rose-500 shadow-lg shadow-rose-500/50 animate-pulse' : 'bg-rose-950 border border-rose-900'}`;
      case 'yellow':
        return `${baseClass} ${isActive ? 'bg-amber-500 shadow-lg shadow-amber-500/50' : 'bg-amber-950 border border-amber-900'}`;
      case 'green':
        return `${baseClass} ${isActive ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-emerald-950 border border-emerald-900'}`;
      default:
        return `${baseClass} bg-slate-800 border border-slate-700`;
    }
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div 
        className={`
          inline-flex ${orientation === 'vertical' ? 'flex-col' : 'flex-row'} 
          ${containerSizeClasses[size]} 
          bg-slate-900 rounded-lg border border-slate-700
        `}
        role="status"
        aria-label={`Status: ${status}`}
      >
        {lights.map((light, index) => (
          <div
            key={index}
            className={`rounded-full transition-all duration-300 ${getLightClass(light)}`}
          />
        ))}
      </div>
      {label && (
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          {label}
        </span>
      )}
    </div>
  );
};
