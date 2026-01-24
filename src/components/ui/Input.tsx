import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, icon, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full rounded-lg 
            bg-white border border-slate-200 text-slate-900
            dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 
            ${icon ? 'pl-10' : 'pl-4'} pr-4 py-2.5 
            focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 
            transition-all outline-none placeholder:text-slate-400 dark:placeholder:text-slate-600
            disabled:opacity-50 disabled:bg-slate-100 dark:disabled:bg-slate-900
            ${error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
};