import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Check, X } from 'lucide-react';

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  showStrength?: boolean;
  strengthRules?: {
    minLength?: number;
    requireUppercase?: boolean;
    requireLowercase?: boolean;
    requireNumber?: boolean;
    requireSpecial?: boolean;
  };
}

interface StrengthRule {
  label: string;
  test: (value: string) => boolean;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  error,
  showStrength = false,
  strengthRules = {},
  className = '',
  value,
  defaultValue,
  onChange,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue?.toString() || '');

  const currentValue = value !== undefined ? value.toString() : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) {
      setInternalValue(e.target.value);
    }
    onChange?.(e);
  };

  const {
    minLength = 8,
    requireUppercase = true,
    requireLowercase = true,
    requireNumber = true,
    requireSpecial = true,
  } = strengthRules;

  const rules: StrengthRule[] = [
    { label: `At least ${minLength} characters`, test: (v) => v.length >= minLength },
    ...(requireUppercase ? [{ label: 'One uppercase letter', test: (v: string) => /[A-Z]/.test(v) }] : []),
    ...(requireLowercase ? [{ label: 'One lowercase letter', test: (v: string) => /[a-z]/.test(v) }] : []),
    ...(requireNumber ? [{ label: 'One number', test: (v: string) => /[0-9]/.test(v) }] : []),
    ...(requireSpecial ? [{ label: 'One special character', test: (v: string) => /[!@#$%^&*(),.?":{}|<>]/.test(v) }] : []),
  ];

  const passedRules = rules.filter(rule => rule.test(currentValue)).length;
  const strength = rules.length > 0 ? (passedRules / rules.length) * 100 : 0;

  const getStrengthColor = () => {
    if (strength < 33) return 'bg-rose-500';
    if (strength < 66) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const getStrengthLabel = () => {
    if (strength < 33) return 'Weak';
    if (strength < 66) return 'Medium';
    return 'Strong';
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
          flex items-center
          bg-white border border-slate-200 rounded-lg
          dark:bg-slate-950 dark:border-slate-800
          focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:border-indigo-500
          transition-all
          ${error ? 'border-rose-500 focus-within:border-rose-500 focus-within:ring-rose-500/20' : ''}
        `}
      >
        <div className="pl-3 text-slate-400 dark:text-slate-500">
          <Lock size={16} />
        </div>
        <input
          type={showPassword ? 'text' : 'password'}
          value={currentValue}
          onChange={handleChange}
          className={`
            flex-1 py-2.5 px-3 bg-transparent
            text-slate-900 dark:text-slate-200
            placeholder:text-slate-400 dark:placeholder:text-slate-600
            outline-none
            disabled:opacity-50 disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      {error && <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">{error}</p>}

      {showStrength && currentValue && (
        <div className="mt-3 space-y-2">
          {/* Strength bar */}
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${getStrengthColor()} transition-all duration-300`}
                style={{ width: `${strength}%` }}
              />
            </div>
            <span className={`text-xs font-medium ${
              strength < 33 ? 'text-rose-500' :
              strength < 66 ? 'text-amber-500' :
              'text-emerald-500'
            }`}>
              {getStrengthLabel()}
            </span>
          </div>

          {/* Rules checklist */}
          <div className="grid grid-cols-2 gap-1">
            {rules.map((rule, index) => {
              const passed = rule.test(currentValue);
              return (
                <div
                  key={index}
                  className={`flex items-center gap-1.5 text-xs ${
                    passed ? 'text-emerald-500' : 'text-slate-400'
                  }`}
                >
                  {passed ? <Check size={12} /> : <X size={12} />}
                  <span>{rule.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
