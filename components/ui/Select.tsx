import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
}

export const Select: React.FC<SelectProps> = ({ label, options, error, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          className={`
            w-full appearance-none rounded-lg 
            bg-white border border-slate-200 text-slate-900
            dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 
            pl-4 pr-10 py-2.5 
            focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 
            transition-all outline-none
            disabled:opacity-50 disabled:bg-slate-100 dark:disabled:bg-slate-900
            ${error ? 'border-rose-500 focus:border-rose-500' : ''}
            ${className}
          `}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 dark:text-slate-500">
          <ChevronDown size={16} />
        </div>
      </div>
      {error && <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
};