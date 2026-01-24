
import React from 'react';

interface TickerProps {
  messages: string[];
  speed?: number; // seconds
  variant?: 'info' | 'warning' | 'error';
  className?: string;
}

export const Ticker: React.FC<TickerProps> = ({ 
  messages, 
  speed = 20, 
  variant = 'info',
  className = '' 
}) => {
  const bgColors = {
    info: 'bg-indigo-900/20 border-indigo-500/20 text-indigo-400',
    warning: 'bg-amber-900/20 border-amber-500/20 text-amber-400',
    error: 'bg-rose-900/20 border-rose-500/20 text-rose-400',
  };

  return (
    <div className={`relative overflow-hidden h-10 flex items-center border-y ${bgColors[variant]} ${className}`}>
      <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-50 dark:from-slate-950 to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-50 dark:from-slate-950 to-transparent z-10" />
      
      <div 
        className="whitespace-nowrap flex gap-16 animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        {/* Duplicate content to ensure smooth loop */}
        {[...messages, ...messages].map((msg, i) => (
          <span key={i} className="font-mono text-xs uppercase font-bold flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />
            {msg}
          </span>
        ))}
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee linear infinite;
        }
      `}</style>
    </div>
  );
};
