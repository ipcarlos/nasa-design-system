import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface NumberInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'> {
  label?: string;
  error?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'stepper';
  hideControls?: boolean;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  label,
  error,
  value,
  defaultValue = 0,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  precision = 0,
  size = 'md',
  variant = 'default',
  hideControls = false,
  className = '',
  disabled,
  ...props
}) => {
  const [internalValue, setInternalValue] = useState<number>(defaultValue);
  
  const currentValue = value !== undefined ? value : internalValue;

  const clamp = (num: number) => Math.min(Math.max(num, min), max);
  const formatValue = (num: number) => Number(num.toFixed(precision));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(e.target.value);
    if (!isNaN(parsed)) {
      const clamped = clamp(formatValue(parsed));
      if (value === undefined) {
        setInternalValue(clamped);
      }
      onChange?.(clamped);
    }
  };

  const handleIncrement = () => {
    if (disabled) return;
    const newValue = clamp(formatValue(currentValue + step));
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  const handleDecrement = () => {
    if (disabled) return;
    const newValue = clamp(formatValue(currentValue - step));
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      handleIncrement();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      handleDecrement();
    }
  };

  const sizes = {
    sm: { padding: 'py-1.5 px-2', text: 'text-sm', button: 'w-7 h-7', icon: 12 },
    md: { padding: 'py-2.5 px-3', text: 'text-base', button: 'w-9 h-9', icon: 14 },
    lg: { padding: 'py-3 px-4', text: 'text-lg', button: 'w-11 h-11', icon: 16 },
  };

  const sizeConfig = sizes[size];

  const buttonClass = `
    ${sizeConfig.button}
    flex items-center justify-center
    text-slate-500 hover:text-slate-700 dark:hover:text-slate-300
    hover:bg-slate-100 dark:hover:bg-slate-800
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent
    transition-colors
  `;

  if (variant === 'stepper') {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
            {label}
          </label>
        )}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleDecrement}
            disabled={disabled || currentValue <= min}
            className={`
              ${buttonClass}
              rounded-lg border border-slate-200 dark:border-slate-700
            `}
            aria-label="Decrease value"
          >
            <Minus size={sizeConfig.icon} />
          </button>
          <input
            type="number"
            value={currentValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className={`
              w-20 text-center ${sizeConfig.padding} ${sizeConfig.text}
              bg-white border border-slate-200 text-slate-900 rounded-lg
              dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200
              focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500
              outline-none transition-all
              [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
              disabled:opacity-50 disabled:cursor-not-allowed
              ${error ? 'border-rose-500' : ''}
              ${className}
            `}
            {...props}
          />
          <button
            type="button"
            onClick={handleIncrement}
            disabled={disabled || currentValue >= max}
            className={`
              ${buttonClass}
              rounded-lg border border-slate-200 dark:border-slate-700
            `}
            aria-label="Increase value"
          >
            <Plus size={sizeConfig.icon} />
          </button>
        </div>
        {error && <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">{error}</p>}
      </div>
    );
  }

  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div 
        className={`
          flex items-center
          bg-white border border-slate-200 rounded-lg
          dark:bg-slate-950 dark:border-slate-800
          focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:border-indigo-500
          ${error ? 'border-rose-500 focus-within:border-rose-500 focus-within:ring-rose-500/20' : ''}
          ${disabled ? 'opacity-50' : ''}
        `}
      >
        <input
          type="number"
          value={currentValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          className={`
            flex-1 ${sizeConfig.padding} ${sizeConfig.text}
            bg-transparent text-slate-900 dark:text-slate-200
            outline-none
            [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
            disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        />
        {!hideControls && (
          <div className="flex flex-col border-l border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={handleIncrement}
              disabled={disabled || currentValue >= max}
              className="px-2 py-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Increase value"
            >
              <Plus size={12} />
            </button>
            <button
              type="button"
              onClick={handleDecrement}
              disabled={disabled || currentValue <= min}
              className="px-2 py-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border-t border-slate-200 dark:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Decrease value"
            >
              <Minus size={12} />
            </button>
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
};
