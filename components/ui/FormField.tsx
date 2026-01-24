import React from 'react';
import { AlertCircle, Info } from 'lucide-react';

interface FormFieldProps {
  label?: string;
  description?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  optional?: boolean;
  maxLength?: number;
  currentLength?: number;
  children: React.ReactNode;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  description,
  error,
  hint,
  required,
  optional,
  maxLength,
  currentLength,
  children,
  className = '',
}) => {
  const showCounter = maxLength !== undefined && currentLength !== undefined;
  const isOverLimit = showCounter && currentLength > maxLength;

  return (
    <div className={`w-full ${className}`}>
      {/* Header */}
      {(label || description) && (
        <div className="mb-1.5">
          <div className="flex items-center gap-2">
            {label && (
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {label}
              </label>
            )}
            {required && (
              <span className="text-rose-500 text-xs">*</span>
            )}
            {optional && (
              <span className="text-slate-400 dark:text-slate-500 text-xs font-normal normal-case">(optional)</span>
            )}
          </div>
          {description && (
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{description}</p>
          )}
        </div>
      )}

      {/* Field */}
      {children}

      {/* Footer */}
      <div className="flex items-start justify-between gap-4 mt-1.5">
        <div className="flex-1">
          {error && (
            <p className="flex items-center gap-1 text-xs text-rose-500 dark:text-rose-400">
              <AlertCircle size={12} />
              {error}
            </p>
          )}
          {!error && hint && (
            <p className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
              <Info size={12} />
              {hint}
            </p>
          )}
        </div>
        {showCounter && (
          <span className={`text-xs tabular-nums ${
            isOverLimit 
              ? 'text-rose-500' 
              : currentLength >= maxLength * 0.9 
                ? 'text-amber-500' 
                : 'text-slate-400'
          }`}>
            {currentLength}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
};
