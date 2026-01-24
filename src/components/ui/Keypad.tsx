
import React from 'react';
import { Delete, Check } from 'lucide-react';

interface KeypadProps {
  onKeyPress: (key: string) => void;
  onDelete: () => void;
  onSubmit: () => void;
  disabled?: boolean;
  className?: string;
}

export const Keypad: React.FC<KeypadProps> = ({ 
  onKeyPress, 
  onDelete, 
  onSubmit, 
  disabled = false,
  className = '' 
}) => {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'ENT'];

  const handlePress = (k: string) => {
    if (disabled) return;
    if (k === 'CLR') onDelete();
    else if (k === 'ENT') onSubmit();
    else onKeyPress(k);
  };

  return (
    <div className={`grid grid-cols-3 gap-3 p-4 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-white/10 shadow-inner max-w-[240px] ${className}`}>
      {keys.map((k) => {
        let content: React.ReactNode = k;
        let variantStyles = "bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500";
        
        if (k === 'CLR') {
          content = <Delete size={20} />;
          variantStyles = "bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/30 hover:bg-rose-100 dark:hover:bg-rose-500/20";
        } else if (k === 'ENT') {
          content = <Check size={20} />;
          variantStyles = "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/30 hover:bg-blue-100 dark:hover:bg-blue-500/20";
        }

        return (
          <button
            key={k}
            onClick={() => handlePress(k)}
            disabled={disabled}
            className={`
              h-12 rounded-lg border shadow-sm flex items-center justify-center font-display font-bold text-lg
              active:scale-95 transition-all duration-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50
              disabled:opacity-50 disabled:cursor-not-allowed
              ${variantStyles}
            `}
            aria-label={k === 'CLR' ? 'Clear' : k === 'ENT' ? 'Enter' : k}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
};
