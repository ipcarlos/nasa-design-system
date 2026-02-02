import React from 'react';

interface InlineStatProps {
  label: string;
  value: React.ReactNode;
  description?: string;
  icon?: React.ReactNode;
  align?: 'start' | 'center' | 'end';
  className?: string;
}

export const InlineStat: React.FC<InlineStatProps> = ({
  label,
  value,
  description,
  icon,
  align = 'start',
  className = ''
}) => {
  const alignments = {
    start: 'items-start text-left',
    center: 'items-center text-center',
    end: 'items-end text-right'
  };

  return (
    <div className={`flex gap-3 ${alignments[align]} ${className}`}>
      {icon && (
        <div className="mt-1 h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center">
          {icon}
        </div>
      )}
      <div>
        <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {label}
        </p>
        <p className="text-lg font-semibold text-slate-900 dark:text-white">
          {value}
        </p>
        {description && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};
