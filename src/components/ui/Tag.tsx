import React from 'react';
import { X } from 'lucide-react';

interface TagProps {
  label: string;
  onRemove?: () => void;
  onClick?: () => void;
  className?: string;
}

export const Tag: React.FC<TagProps> = ({ label, onRemove, onClick, className = '' }) => {
  return (
    <span 
      className={`
        inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium transition-all
        bg-indigo-50 text-indigo-700 border border-indigo-200
        dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20
        ${onClick ? 'cursor-pointer hover:bg-indigo-100 dark:hover:bg-indigo-500/20' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {label}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-1.5 -mr-1 p-0.5 rounded-full hover:bg-indigo-200 dark:hover:bg-indigo-400/20 text-indigo-500 dark:text-indigo-400 transition-colors"
          aria-label={`Remove ${label}`}
        >
          <X size={12} />
        </button>
      )}
    </span>
  );
};