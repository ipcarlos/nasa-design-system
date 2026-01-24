import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Radio: React.FC<RadioProps> = ({ label, className = '', ...props }) => {
  return (
    <label className={`inline-flex items-center gap-2.5 cursor-pointer group ${className}`}>
      <div className="relative flex items-center">
        <input 
          type="radio" 
          className="peer sr-only" 
          {...props} 
        />
        <div className={`
          w-5 h-5 rounded-full border transition-all duration-200 flex items-center justify-center
          bg-white border-slate-300
          peer-checked:border-indigo-600
          dark:bg-slate-950 dark:border-slate-700
          group-hover:border-indigo-400 dark:group-hover:border-indigo-500
          peer-focus:ring-2 peer-focus:ring-indigo-500/30
          peer-disabled:opacity-50 peer-disabled:cursor-not-allowed
          peer-checked:[&_div]:opacity-100 peer-checked:[&_div]:scale-100
        `}>
          <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400 opacity-0 transform scale-0 transition-all duration-200" />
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