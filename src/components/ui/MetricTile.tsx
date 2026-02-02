import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

interface MetricTileProps {
  title: string;
  value: React.ReactNode;
  delta?: string;
  deltaDirection?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  variant?: 'default' | 'info' | 'success' | 'warning' | 'danger';
  className?: string;
}

export const MetricTile: React.FC<MetricTileProps> = ({
  title,
  value,
  delta,
  deltaDirection = 'neutral',
  icon,
  variant = 'default',
  className = ''
}) => {
  const accents = {
    default: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
    info: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300',
    success: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300',
    warning: 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300',
    danger: 'bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300'
  };

  const deltaStyles = {
    up: 'text-emerald-500',
    down: 'text-rose-500',
    neutral: 'text-slate-500'
  };

  const DeltaIcon = deltaDirection === 'up' ? ArrowUpRight : deltaDirection === 'down' ? ArrowDownRight : Minus;

  return (
    <div
      className={`rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900/50 p-4 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {icon && (
            <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${accents[variant]}`}>
              {icon}
            </div>
          )}
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {title}
            </p>
            <p className="text-2xl font-display font-semibold text-slate-900 dark:text-white">
              {value}
            </p>
          </div>
        </div>
        {delta && (
          <div className={`inline-flex items-center gap-1 text-xs font-semibold ${deltaStyles[deltaDirection]}`}>
            <DeltaIcon size={14} />
            <span>{delta}</span>
          </div>
        )}
      </div>
    </div>
  );
};
