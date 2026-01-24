import React from 'react';
import { Check, Minus } from 'lucide-react';

interface CheckboxOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface CheckboxGroupProps {
  name: string;
  label?: string;
  options: CheckboxOption[];
  value?: string[];
  onChange?: (value: string[]) => void;
  variant?: 'default' | 'cards';
  orientation?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
  error?: string;
  selectAll?: boolean;
  className?: string;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  name,
  label,
  options,
  value = [],
  onChange,
  variant = 'default',
  orientation = 'vertical',
  size = 'md',
  error,
  selectAll = false,
  className = '',
}) => {
  const sizes = {
    sm: { checkbox: 'w-4 h-4', icon: 10, text: 'text-sm', padding: 'p-2.5' },
    md: { checkbox: 'w-5 h-5', icon: 14, text: 'text-base', padding: 'p-3' },
    lg: { checkbox: 'w-6 h-6', icon: 16, text: 'text-lg', padding: 'p-4' },
  };

  const sizeConfig = sizes[size];

  const handleToggle = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange?.(value.filter(v => v !== optionValue));
    } else {
      onChange?.([...value, optionValue]);
    }
  };

  const handleSelectAll = () => {
    const enabledOptions = options.filter(o => !o.disabled).map(o => o.value);
    if (value.length === enabledOptions.length) {
      onChange?.([]);
    } else {
      onChange?.(enabledOptions);
    }
  };

  const allSelected = options.filter(o => !o.disabled).every(o => value.includes(o.value));
  const someSelected = value.length > 0 && !allSelected;

  const renderDefaultCheckbox = (option: CheckboxOption) => {
    const isChecked = value.includes(option.value);
    return (
      <label
        key={option.value}
        className={`
          inline-flex items-start gap-2.5 cursor-pointer group
          ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <div className="relative flex items-center pt-0.5">
          <input
            type="checkbox"
            name={name}
            value={option.value}
            checked={isChecked}
            onChange={() => handleToggle(option.value)}
            disabled={option.disabled}
            className="peer sr-only"
          />
          <div className={`
            ${sizeConfig.checkbox} rounded border transition-all duration-200 flex items-center justify-center
            bg-white border-slate-300 text-white
            peer-checked:bg-indigo-600 peer-checked:border-indigo-600
            dark:bg-slate-950 dark:border-slate-700
            group-hover:border-indigo-400 dark:group-hover:border-indigo-500
            peer-focus:ring-2 peer-focus:ring-indigo-500/30
            peer-disabled:cursor-not-allowed
            peer-checked:[&_svg]:opacity-100 peer-checked:[&_svg]:scale-100
          `}>
            <Check size={sizeConfig.icon} strokeWidth={3} className="opacity-0 transform scale-50 transition-all duration-200" />
          </div>
        </div>
        <div className="flex flex-col">
          <span className={`${sizeConfig.text} text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors select-none`}>
            {option.label}
          </span>
          {option.description && (
            <span className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{option.description}</span>
          )}
        </div>
      </label>
    );
  };

  const renderCardCheckbox = (option: CheckboxOption) => {
    const isChecked = value.includes(option.value);
    return (
      <label
        key={option.value}
        className={`
          relative flex items-start gap-3 cursor-pointer ${sizeConfig.padding}
          rounded-lg border-2 transition-all
          ${isChecked 
            ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30' 
            : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600'}
          ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input
          type="checkbox"
          name={name}
          value={option.value}
          checked={isChecked}
          onChange={() => handleToggle(option.value)}
          disabled={option.disabled}
          className="sr-only"
        />
        <div className={`
          ${sizeConfig.checkbox} rounded border-2 transition-all duration-200 flex items-center justify-center shrink-0 mt-0.5
          ${isChecked 
            ? 'border-indigo-600 bg-indigo-600 text-white' 
            : 'border-slate-300 dark:border-slate-600'}
        `}>
          {isChecked && <Check size={sizeConfig.icon} strokeWidth={3} />}
        </div>
        <div className="flex flex-col">
          <span className={`${sizeConfig.text} font-medium text-slate-900 dark:text-white select-none`}>
            {option.label}
          </span>
          {option.description && (
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{option.description}</span>
          )}
        </div>
      </label>
    );
  };

  const renderSelectAll = () => (
    <label className="inline-flex items-center gap-2.5 cursor-pointer group mb-2 pb-2 border-b border-slate-200 dark:border-slate-700">
      <div className="relative flex items-center">
        <input
          type="checkbox"
          checked={allSelected}
          onChange={handleSelectAll}
          className="peer sr-only"
        />
        <div className={`
          ${sizeConfig.checkbox} rounded border transition-all duration-200 flex items-center justify-center
          bg-white border-slate-300 text-white
          ${allSelected || someSelected ? 'bg-indigo-600 border-indigo-600' : ''}
          dark:bg-slate-950 dark:border-slate-700
          group-hover:border-indigo-400 dark:group-hover:border-indigo-500
          peer-focus:ring-2 peer-focus:ring-indigo-500/30
        `}>
          {allSelected && <Check size={sizeConfig.icon} strokeWidth={3} />}
          {someSelected && <Minus size={sizeConfig.icon} strokeWidth={3} />}
        </div>
      </div>
      <span className={`${sizeConfig.text} font-medium text-slate-700 dark:text-slate-300 select-none`}>
        Select All
      </span>
    </label>
  );

  const orientationClass = {
    horizontal: 'flex flex-wrap gap-4',
    vertical: 'flex flex-col gap-3',
  };

  const getContent = () => {
    const checkboxes = variant === 'cards'
      ? options.map(renderCardCheckbox)
      : options.map(renderDefaultCheckbox);

    if (variant === 'cards') {
      return (
        <div className={orientation === 'horizontal' ? 'grid grid-cols-2 gap-3' : 'flex flex-col gap-3'}>
          {checkboxes}
        </div>
      );
    }

    return (
      <div className={orientationClass[orientation]}>
        {checkboxes}
      </div>
    );
  };

  return (
    <div className={`w-full ${className}`} role="group" aria-labelledby={label ? `${name}-label` : undefined}>
      {label && (
        <label 
          id={`${name}-label`}
          className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider"
        >
          {label}
        </label>
      )}
      {selectAll && variant === 'default' && renderSelectAll()}
      {getContent()}
      {error && <p className="mt-1.5 text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
};
