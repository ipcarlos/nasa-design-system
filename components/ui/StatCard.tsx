import React from 'react';
import { CheckCircle, Clock } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtext?: React.ReactNode;
  icon: React.ReactNode;
  /** Background color class for the icon container, e.g. "bg-cyan-500" */
  color?: string;
  className?: string;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  subtext, 
  icon, 
  color = 'bg-indigo-500', 
  className = '',
  onClick
}) => {
  // Helper to determine icon for string-based subtext if it looks like a trend
  const renderSubtext = () => {
    if (typeof subtext !== 'string') return subtext;
    
    const isPositive = subtext.startsWith('+');
    
    return (
      <span className="flex items-center gap-1">
        {isPositive ? (
          <CheckCircle size={12} className="text-emerald-500" />
        ) : (
          <Clock size={12} className="text-slate-400" />
        )}
        {subtext}
      </span>
    );
  };

  return (
    <div 
      onClick={onClick}
      className={`
        bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-xl p-6 shadow-sm 
        flex items-start justify-between group 
        hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all duration-200
        ${onClick ? 'cursor-pointer hover:shadow-md' : ''}
        ${className}
      `}
    >
      <div>
         <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">{title}</p>
         <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">{value}</h3>
         <div className="text-xs text-slate-400 mt-2">
           {renderSubtext()}
         </div>
      </div>
      <div className={`
        p-3 rounded-lg ${color} bg-opacity-10 dark:bg-opacity-20 text-opacity-100 
        group-hover:scale-110 transition-transform duration-300
        text-slate-900 dark:text-white
      `}>
        {icon}
      </div>
    </div>
  );
};