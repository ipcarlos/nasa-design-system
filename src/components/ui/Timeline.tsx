import React from 'react';

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  status?: 'default' | 'success' | 'warning' | 'error' | 'info';
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

export const Timeline: React.FC<TimelineProps> = ({ items, className = '' }) => {
  const statusColors = {
    default: 'bg-slate-200 dark:bg-slate-700 border-slate-50 dark:border-slate-900',
    success: 'bg-emerald-500 border-emerald-100 dark:border-emerald-900',
    warning: 'bg-amber-500 border-amber-100 dark:border-amber-900',
    error: 'bg-rose-500 border-rose-100 dark:border-rose-900',
    info: 'bg-blue-500 border-blue-100 dark:border-blue-900',
  };

  return (
    <div className={`relative space-y-8 pl-4 ${className}`}>
      {/* Vertical Line */}
      <div className="absolute top-2 bottom-2 left-[19px] w-0.5 bg-slate-200 dark:bg-slate-800 -z-10" />

      {items.map((item) => (
        <div key={item.id} className="relative flex gap-6 group">
          {/* Dot / Icon */}
          <div 
            className={`
              flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-4 
              z-10 transition-transform group-hover:scale-110 shadow-sm
              ${statusColors[item.status || 'default']}
              ${item.icon ? 'text-white' : ''}
            `}
          >
            {item.icon}
          </div>

          {/* Content */}
          <div className="flex-1 bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
              <h4 className="font-medium text-slate-900 dark:text-white text-sm">{item.title}</h4>
              <time className="text-xs text-slate-500 font-mono">{item.date}</time>
            </div>
            {item.description && (
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};