import React from 'react';
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';

interface AlertProps {
  title: string;
  description?: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  onClose?: () => void;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({ 
  title, 
  description, 
  variant = 'info', 
  onClose,
  className = ''
}) => {
  const styles = {
    info: {
      container: "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-200",
      icon: "text-blue-600 dark:text-blue-400"
    },
    success: {
      container: "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-200",
      icon: "text-emerald-600 dark:text-emerald-400"
    },
    warning: {
      container: "bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-500/10 dark:border-amber-500/20 dark:text-amber-200",
      icon: "text-amber-600 dark:text-amber-400"
    },
    error: {
      container: "bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-500/10 dark:border-rose-500/20 dark:text-rose-200",
      icon: "text-rose-600 dark:text-rose-400"
    }
  };

  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertCircle,
    error: XCircle
  };

  const Icon = icons[variant];
  const currentStyle = styles[variant];

  return (
    <div className={`relative flex gap-3 p-4 rounded-lg border ${currentStyle.container} ${className}`}>
      <Icon className={`shrink-0 mt-0.5 ${currentStyle.icon}`} size={20} />
      <div className="flex-1 mr-2">
        <h5 className="font-medium text-sm mb-1">{title}</h5>
        {description && <p className="text-sm opacity-90">{description}</p>}
      </div>
      {onClose && (
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};