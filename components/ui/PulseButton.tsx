
import React from 'react';

interface PulseButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'danger' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  pulsing?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export const PulseButton: React.FC<PulseButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  pulsing = true,
  className = '',
  icon
}) => {
  const variantStyles = {
    primary: {
      bg: 'bg-indigo-600 hover:bg-indigo-700',
      ring: 'ring-indigo-500/50',
      pulse: 'bg-indigo-500'
    },
    danger: {
      bg: 'bg-rose-600 hover:bg-rose-700',
      ring: 'ring-rose-500/50',
      pulse: 'bg-rose-500'
    },
    success: {
      bg: 'bg-emerald-600 hover:bg-emerald-700',
      ring: 'ring-emerald-500/50',
      pulse: 'bg-emerald-500'
    },
    warning: {
      bg: 'bg-amber-600 hover:bg-amber-700',
      ring: 'ring-amber-500/50',
      pulse: 'bg-amber-500'
    }
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const { bg, ring, pulse } = variantStyles[variant];

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative inline-flex items-center justify-center gap-2
        ${sizeStyles[size]}
        ${bg}
        text-white font-semibold rounded-lg
        transition-all duration-200
        focus:outline-none focus:ring-4 ${ring}
        disabled:opacity-50 disabled:cursor-not-allowed disabled:animate-none
        ${className}
      `}
    >
      {/* Pulse rings */}
      {pulsing && !disabled && (
        <>
          <span className={`absolute inset-0 rounded-lg ${pulse} animate-ping opacity-20`} />
          <span className={`absolute inset-0 rounded-lg ${pulse} animate-pulse opacity-10`} />
        </>
      )}
      
      {/* Content */}
      <span className="relative flex items-center gap-2">
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
      </span>
    </button>
  );
};
