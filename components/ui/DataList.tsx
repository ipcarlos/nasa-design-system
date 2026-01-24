
import React from 'react';

interface DataItem {
  label: string;
  value: React.ReactNode;
}

interface DataListProps {
  data: DataItem[];
  density?: 'compact' | 'normal' | 'relaxed';
  className?: string;
}

export const DataList: React.FC<DataListProps> = ({ 
  data, 
  density = 'normal',
  className = '' 
}) => {
  const spacing = {
    compact: 'py-1 text-xs',
    normal: 'py-2 text-sm',
    relaxed: 'py-3 text-base',
  };

  return (
    <dl className={`w-full ${className}`}>
      {data.map((item, index) => (
        <div 
          key={index} 
          className={`flex items-baseline justify-between ${spacing[density]} border-b border-slate-100 dark:border-white/5 last:border-0`}
        >
          <dt className="font-medium text-slate-500 dark:text-slate-400 shrink-0 pr-2 relative z-10 bg-white dark:bg-slate-900">
            {item.label}
          </dt>
          
          {/* Dotted Leader */}
          <div className="flex-1 border-b border-dotted border-slate-300 dark:border-slate-700 mx-1 mb-1 opacity-50 hidden sm:block"></div>
          
          <dd className="font-mono font-medium text-slate-900 dark:text-white shrink-0 pl-2 relative z-10 bg-white dark:bg-slate-900 text-right">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
};
