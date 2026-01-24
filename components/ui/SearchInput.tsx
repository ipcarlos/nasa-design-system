import React, { useState, useRef } from 'react';
import { Search, X, Loader2 } from 'lucide-react';

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string;
  onSearch?: (value: string) => void;
  onChange?: (value: string) => void;
  onClear?: () => void;
  loading?: boolean;
  variant?: 'default' | 'minimal' | 'pill';
  size?: 'sm' | 'md' | 'lg';
}

export const SearchInput: React.FC<SearchInputProps> = ({
  label,
  onSearch,
  onChange,
  onClear,
  loading = false,
  variant = 'default',
  size = 'md',
  className = '',
  value,
  defaultValue,
  ...props
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue?.toString() || '');
  const inputRef = useRef<HTMLInputElement>(null);
  
  const currentValue = value !== undefined ? value.toString() : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  const handleClear = () => {
    if (value === undefined) {
      setInternalValue('');
    }
    onClear?.();
    onChange?.('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onSearch) {
      onSearch(currentValue);
    }
    if (e.key === 'Escape') {
      handleClear();
    }
  };

  const sizes = {
    sm: 'py-1.5 text-sm',
    md: 'py-2.5',
    lg: 'py-3 text-lg',
  };

  const iconSizes = {
    sm: 14,
    md: 16,
    lg: 20,
  };

  const variants = {
    default: `
      bg-white border border-slate-200
      dark:bg-slate-950 dark:border-slate-800
      focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:border-indigo-500
      rounded-lg
    `,
    minimal: `
      bg-slate-50 border border-transparent
      dark:bg-slate-900
      focus-within:bg-white focus-within:border-slate-200
      dark:focus-within:bg-slate-950 dark:focus-within:border-slate-700
      rounded-lg
    `,
    pill: `
      bg-white border border-slate-200
      dark:bg-slate-950 dark:border-slate-800
      focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:border-indigo-500
      rounded-full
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
          flex items-center gap-2 transition-all
          ${variants[variant]}
          ${className}
        `}
      >
        <div className="pl-3 text-slate-400 dark:text-slate-500">
          {loading ? (
            <Loader2 size={iconSizes[size]} className="animate-spin" />
          ) : (
            <Search size={iconSizes[size]} />
          )}
        </div>
        <input
          ref={inputRef}
          type="search"
          value={currentValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className={`
            flex-1 bg-transparent outline-none
            text-slate-900 dark:text-slate-200
            placeholder:text-slate-400 dark:placeholder:text-slate-600
            disabled:opacity-50 disabled:cursor-not-allowed
            [&::-webkit-search-cancel-button]:hidden
            ${sizes[size]}
          `}
          {...props}
        />
        {currentValue && (
          <button
            type="button"
            onClick={handleClear}
            className="pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
            aria-label="Clear search"
          >
            <X size={iconSizes[size]} />
          </button>
        )}
      </div>
    </div>
  );
};
