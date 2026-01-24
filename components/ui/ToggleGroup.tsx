import React from 'react';

interface ToggleOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface ToggleGroupProps {
  label?: string;
  options: ToggleOption[];
  value?: string | string[];
  onChange?: (value: string | string[]) => void;
  multiple?: boolean;
  variant?: 'default' | 'outline' | 'solid';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  error?: string;
  className?: string;
}

export const ToggleGroup: React.FC<ToggleGroupProps> = ({
  label,
  options,
  value,
  onChange,
  multiple = false,
  variant = 'default',
  size = 'md',
  fullWidth = false,
  error,
  className = '',
}) => {
  const isSelected = (optionValue: string) => {
    if (multiple && Array.isArray(value)) {
      return value.includes(optionValue);
    }
    return value === optionValue;
  };

  const handleToggle = (optionValue: string) => {
    if (multiple) {
      const currentValue = Array.isArray(value) ? value : [];
      if (currentValue.includes(optionValue)) {
        onChange?.(currentValue.filter(v => v !== optionValue));
      } else {
        onChange?.([...currentValue, optionValue]);
      }
    } else {
      onChange?.(optionValue);
    }
  };

  const sizes = {
    sm: { padding: 'px-2.5 py-1.5', text: 'text-xs', icon: 14, gap: 'gap-1' },
    md: { padding: 'px-3.5 py-2', text: 'text-sm', icon: 16, gap: 'gap-1.5' },
    lg: { padding: 'px-5 py-2.5', text: 'text-base', icon: 18, gap: 'gap-2' },
  };

  const sizeConfig = sizes[size];

  const getButtonStyles = (selected: boolean, disabled?: boolean) => {
    const base = `
      inline-flex items-center justify-center ${sizeConfig.padding} ${sizeConfig.text} ${sizeConfig.gap}
      font-medium transition-all select-none
      -ml-px first:ml-0 first:rounded-l-lg last:rounded-r-lg
      focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:z-10
      ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `;

    const variants = {
      default: selected
        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900 dark:border-white z-10'
        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-950 dark:text-slate-400 dark:border-slate-700 dark:hover:bg-slate-800',
      outline: selected
        ? 'bg-indigo-50 text-indigo-700 border-indigo-500 dark:bg-indigo-950 dark:text-indigo-300 z-10'
        : 'bg-transparent text-slate-600 border-slate-200 hover:bg-slate-50 dark:text-slate-400 dark:border-slate-700 dark:hover:bg-slate-800',
      solid: selected
        ? 'bg-indigo-600 text-white border-indigo-600 z-10'
        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700 dark:hover:bg-slate-700',
    };

    return `${base} border ${variants[variant]}`;
  };

  return (
    <div className={`${fullWidth ? 'w-full' : 'inline-block'} ${className}`}>
      {label && (
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div 
        className={`inline-flex ${fullWidth ? 'w-full' : ''}`}
        role={multiple ? 'group' : 'radiogroup'}
      >
        {options.map((option) => {
          const selected = isSelected(option.value);
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => !option.disabled && handleToggle(option.value)}
              disabled={option.disabled}
              className={`
                ${getButtonStyles(selected, option.disabled)}
                ${fullWidth ? 'flex-1' : ''}
              `}
              role={multiple ? 'checkbox' : 'radio'}
              aria-checked={selected}
              aria-disabled={option.disabled}
            >
              {option.icon}
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
      {error && <p className="mt-1.5 text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
};
