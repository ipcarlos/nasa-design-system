import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  title, 
  subtitle,
  action,
  noPadding = false
}) => {
  return (
    <div className={`
      bg-white border border-slate-200 shadow-sm
      dark:bg-slate-900/50 dark:backdrop-blur-xl dark:border-white/5 dark:shadow-none
      rounded-xl overflow-hidden ${className}
    `}>
      {(title || action) && (
        <div className="px-6 py-4 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
          <div>
            {title && <h3 className="text-slate-900 dark:text-white font-display font-medium text-lg">{title}</h3>}
            {subtitle && <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={noPadding ? '' : 'p-6'}>
        {children}
      </div>
    </div>
  );
};