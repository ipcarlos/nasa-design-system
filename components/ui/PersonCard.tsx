import React from 'react';
import { Avatar } from './Avatar';
import { Badge } from './Badge';

interface PersonCardProps {
  name: string;
  role: string;
  image?: string;
  status?: 'active' | 'off-duty' | 'training';
  mission?: string;
  stats?: { label: string; value: string }[];
  className?: string;
}

export const PersonCard: React.FC<PersonCardProps> = ({ 
  name, 
  role, 
  image, 
  status = 'active', 
  mission,
  stats,
  className = '' 
}) => {
  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-xl p-5 shadow-sm hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-colors group ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-4">
          <Avatar src={image} fallback={name.substring(0,2).toUpperCase()} size="lg" status={status === 'active' ? 'online' : status === 'training' ? 'busy' : 'offline'} />
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{name}</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">{role}</p>
            {mission && (
               <div className="mt-1">
                 <Badge variant="neutral" size="sm">{mission}</Badge>
               </div>
            )}
          </div>
        </div>
      </div>
      
      {stats && stats.length > 0 && (
        <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-100 dark:border-white/5">
          {stats.map((stat, idx) => (
            <div key={idx}>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">{stat.label}</p>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200 font-mono">{stat.value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};