import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
          {label}
        </label>
      )}
      <textarea
        className={`
          w-full rounded-lg 
          bg-white border border-slate-200 text-slate-900
          dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200 
          p-4 min-h-[100px]
          focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 
          transition-all outline-none placeholder:text-slate-400 dark:placeholder:text-slate-600
          disabled:opacity-50 disabled:bg-slate-100 dark:disabled:bg-slate-900
          ${error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''}
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
};