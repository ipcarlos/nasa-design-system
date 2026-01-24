
import React from 'react';

interface ChipProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

export const Chip: React.FC<ChipProps> = ({ 
  label, 
  isActive = false, 
  onClick, 
  icon,
  className = '' 
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 border
        ${isActive 
          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-500/20' 
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400'
        }
        ${className}
      `}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {label}
    </button>
  );
};
