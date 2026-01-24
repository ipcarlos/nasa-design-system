
import React, { useRef, useEffect } from 'react';

export interface LogEntry {
  id: string | number;
  timestamp: string;
  message: string;
  type?: 'info' | 'warning' | 'error' | 'success';
}

interface TerminalProps {
  logs: LogEntry[];
  title?: string;
  className?: string;
  maxHeight?: string;
}

export const Terminal: React.FC<TerminalProps> = ({ 
  logs, 
  title = "SYSTEM_LOG", 
  className = '',
  maxHeight = '300px'
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const typeStyles = {
    info: 'text-slate-300',
    warning: 'text-amber-400',
    error: 'text-rose-400',
    success: 'text-emerald-400',
  };

  return (
    <div className={`rounded-lg overflow-hidden border border-slate-800 bg-[#0c0c0c] font-mono text-xs shadow-2xl ${className}`}>
      <div className="bg-slate-900/80 backdrop-blur px-4 py-2 border-b border-slate-800 flex items-center justify-between select-none">
        <span className="text-slate-400 font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          {title}
        </span>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
        </div>
      </div>
      <div 
        ref={scrollRef}
        className="p-4 overflow-y-auto space-y-1 custom-scrollbar"
        style={{ maxHeight }}
      >
        {logs.length === 0 && <span className="text-slate-600 opacity-50">_waiting for input...</span>}
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3 font-mono opacity-90 hover:opacity-100 transition-opacity">
            <span className="text-slate-600 shrink-0 select-none">[{log.timestamp}]</span>
            <span className={`${typeStyles[log.type || 'info']} break-all`}>
              {log.type === 'error' && <span className="mr-2 text-rose-500 font-bold bg-rose-500/10 px-1 rounded">ERR</span>}
              {log.type === 'warning' && <span className="mr-2 text-amber-500 font-bold bg-amber-500/10 px-1 rounded">WARN</span>}
              {log.message}
            </span>
          </div>
        ))}
        <div className="animate-pulse text-indigo-500 mt-2 font-bold">_</div>
      </div>
    </div>
  );
};
