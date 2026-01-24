import React from 'react';

interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  name: string;
  label?: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  variant?: 'default' | 'cards' | 'buttons';
  orientation?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
  error?: string;
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  label,
  options,
  value,
  onChange,
  variant = 'default',
  orientation = 'vertical',
  size = 'md',
  error,
  className = '',
}) => {
  const sizes = {
    sm: { radio: 'w-4 h-4', inner: 'w-2 h-2', text: 'text-sm', padding: 'p-2.5' },
    md: { radio: 'w-5 h-5', inner: 'w-2.5 h-2.5', text: 'text-base', padding: 'p-3' },
    lg: { radio: 'w-6 h-6', inner: 'w-3 h-3', text: 'text-lg', padding: 'p-4' },
  };

  const sizeConfig = sizes[size];

  const renderDefaultRadio = (option: RadioOption) => (
    <label
      key={option.value}
      className={`
        inline-flex items-start gap-2.5 cursor-pointer group
        ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <div className="relative flex items-center pt-0.5">
        <input
          type="radio"
          name={name}
          value={option.value}
          checked={value === option.value}
          onChange={() => onChange?.(option.value)}
          disabled={option.disabled}
          className="peer sr-only"
        />
        <div className={`
          ${sizeConfig.radio} rounded-full border-2 transition-all duration-200 flex items-center justify-center
          bg-white border-slate-300
          peer-checked:border-indigo-600
          dark:bg-slate-950 dark:border-slate-700
          group-hover:border-indigo-400 dark:group-hover:border-indigo-500
          peer-focus:ring-2 peer-focus:ring-indigo-500/30
          peer-disabled:cursor-not-allowed
          peer-checked:[&_div]:opacity-100 peer-checked:[&_div]:scale-100
        `}>
          <div className={`${sizeConfig.inner} rounded-full bg-indigo-600 dark:bg-indigo-400 opacity-0 transform scale-0 transition-all duration-200`} />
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

  const renderCardRadio = (option: RadioOption) => {
    const isSelected = value === option.value;
    return (
      <label
        key={option.value}
        className={`
          relative flex items-start gap-3 cursor-pointer ${sizeConfig.padding}
          rounded-lg border-2 transition-all
          ${isSelected 
            ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30' 
            : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600'}
          ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input
          type="radio"
          name={name}
          value={option.value}
          checked={isSelected}
          onChange={() => onChange?.(option.value)}
          disabled={option.disabled}
          className="sr-only"
        />
        <div className={`
          ${sizeConfig.radio} rounded-full border-2 transition-all duration-200 flex items-center justify-center shrink-0 mt-0.5
          ${isSelected 
            ? 'border-indigo-600 bg-indigo-600' 
            : 'border-slate-300 dark:border-slate-600'}
        `}>
          {isSelected && <div className={`${sizeConfig.inner} rounded-full bg-white`} />}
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

  const renderButtonRadio = (option: RadioOption) => {
    const isSelected = value === option.value;
    return (
      <label
        key={option.value}
        className={`
          inline-flex items-center justify-center cursor-pointer ${sizeConfig.padding} px-4
          border transition-all ${sizeConfig.text} font-medium select-none
          first:rounded-l-lg last:rounded-r-lg -ml-px first:ml-0
          ${isSelected 
            ? 'border-indigo-500 bg-indigo-600 text-white z-10' 
            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}
          ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input
          type="radio"
          name={name}
          value={option.value}
          checked={isSelected}
          onChange={() => onChange?.(option.value)}
          disabled={option.disabled}
          className="sr-only"
        />
        {option.label}
      </label>
    );
  };

  const orientationClass = {
    horizontal: 'flex flex-wrap gap-4',
    vertical: 'flex flex-col gap-3',
  };

  const getContent = () => {
    switch (variant) {
      case 'cards':
        return (
          <div className={orientation === 'horizontal' ? 'grid grid-cols-2 gap-3' : 'flex flex-col gap-3'}>
            {options.map(renderCardRadio)}
          </div>
        );
      case 'buttons':
        return (
          <div className="inline-flex">
            {options.map(renderButtonRadio)}
          </div>
        );
      default:
        return (
          <div className={orientationClass[orientation]}>
            {options.map(renderDefaultRadio)}
          </div>
        );
    }
  };

  return (
    <div className={`w-full ${className}`} role="radiogroup" aria-labelledby={label ? `${name}-label` : undefined}>
      {label && (
        <label 
          id={`${name}-label`}
          className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider"
        >
          {label}
        </label>
      )}
      {getContent()}
      {error && <p className="mt-1.5 text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
};
