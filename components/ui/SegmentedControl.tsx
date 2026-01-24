
import React from 'react';

export interface SegmentOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface SegmentedControlProps {
  options: SegmentOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  size?: 'sm' | 'md';
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  options,
  value,
  onChange,
  className = '',
  size = 'md'
}) => {
  const padding = size === 'sm' ? 'p-0.5' : 'p-1';
  const itemPadding = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm';

  return (
    <div className={`bg-slate-100 dark:bg-slate-900 ${padding} rounded-lg inline-flex border border-slate-200 dark:border-slate-800 ${className}`}>
      {options.map((option) => {
        const isActive = value === option.value;
        return (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`
              flex items-center gap-2 ${itemPadding} rounded-md font-medium transition-all duration-200
              ${isActive 
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm ring-1 ring-black/5 dark:ring-white/5' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
              }
            `}
            type="button"
          >
            {option.icon && <span className={isActive ? 'text-indigo-500' : ''}>{option.icon}</span>}
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
