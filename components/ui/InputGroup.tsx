import React from 'react';

interface InputGroupProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  variant?: 'default' | 'filled' | 'flushed';
}

export const InputGroup: React.FC<InputGroupProps> = ({ 
  label, 
  error, 
  prefix, 
  suffix, 
  variant = 'default',
  className = '', 
  ...props 
}) => {
  const baseInput = `
    w-full outline-none bg-transparent
    placeholder:text-slate-400 dark:placeholder:text-slate-600
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const variants = {
    default: `
      bg-white border border-slate-200 text-slate-900
      dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200
      focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:border-indigo-500
      rounded-lg
    `,
    filled: `
      bg-slate-100 border-2 border-transparent text-slate-900
      dark:bg-slate-800 dark:text-slate-200
      focus-within:bg-white focus-within:border-indigo-500
      dark:focus-within:bg-slate-900
      rounded-lg
    `,
    flushed: `
      bg-transparent border-b-2 border-slate-200 text-slate-900
      dark:border-slate-700 dark:text-slate-200
      focus-within:border-indigo-500
      rounded-none
    `,
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div 
        className={`
          flex items-center transition-all
          ${variants[variant]}
          ${error ? 'border-rose-500 focus-within:border-rose-500 focus-within:ring-rose-500/20' : ''}
        `}
      >
        {prefix && (
          <div className="flex items-center pl-3 text-slate-500 dark:text-slate-400 select-none">
            {prefix}
          </div>
        )}
        <input
          className={`
            ${baseInput}
            ${variant === 'flushed' ? 'py-2' : 'py-2.5'}
            ${prefix ? 'pl-2' : 'pl-4'}
            ${suffix ? 'pr-2' : 'pr-4'}
            ${className}
          `}
          {...props}
        />
        {suffix && (
          <div className="flex items-center pr-3 text-slate-500 dark:text-slate-400 select-none">
            {suffix}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
};
