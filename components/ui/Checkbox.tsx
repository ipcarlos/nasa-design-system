import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, className = '', ...props }) => {
  return (
    <label className={`inline-flex items-center gap-2.5 cursor-pointer group ${className}`}>
      <div className="relative flex items-center">
        <input 
          type="checkbox" 
          className="peer sr-only" 
          {...props} 
        />
        <div className={`
          w-5 h-5 rounded border transition-all duration-200 flex items-center justify-center
          bg-white border-slate-300 text-white
          peer-checked:bg-indigo-600 peer-checked:border-indigo-600
          dark:bg-slate-950 dark:border-slate-700
          group-hover:border-indigo-400 dark:group-hover:border-indigo-500
          peer-focus:ring-2 peer-focus:ring-indigo-500/30
          peer-disabled:opacity-50 peer-disabled:cursor-not-allowed
          peer-checked:[&_svg]:opacity-100 peer-checked:[&_svg]:scale-100
        `}>
          <Check size={14} strokeWidth={3} className="opacity-0 transform scale-50 transition-all duration-200" />
        </div>
      </div>
      {label && (
        <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors select-none">
          {label}
        </span>
      )}
    </label>
  );
};