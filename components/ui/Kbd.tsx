import React from 'react';

interface KbdProps {
  children: React.ReactNode;
  className?: string;
}

export const Kbd: React.FC<KbdProps> = ({ children, className = '' }) => {
  return (
    <kbd className={`
      inline-flex items-center justify-center h-6 min-w-[24px] px-1.5 
      text-[10px] font-mono font-medium text-slate-500 dark:text-slate-400
      bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 
      rounded shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08)] dark:shadow-none
      select-none
      ${className}
    `}>
      {children}
    </kbd>
  );
};