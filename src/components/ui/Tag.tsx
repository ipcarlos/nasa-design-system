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
        bg-blue-50 text-blue-700 border border-blue-200
        dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20
        ${onClick ? 'cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-500/20' : ''}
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
          className="ml-1.5 -mr-1 p-0.5 rounded-full hover:bg-blue-200 dark:hover:bg-blue-400/20 text-blue-500 dark:text-blue-400 transition-colors"
          aria-label={`Remove ${label}`}
        >
          <X size={12} />
        </button>
      )}
    </span>
  );
};