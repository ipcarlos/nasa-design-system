
import React from 'react';

interface LCDScreenProps {
  text: string;
  label?: string;
  className?: string;
}

export const LCDScreen: React.FC<LCDScreenProps> = ({ text, label, className = '' }) => {
  return (
    <div className={`inline-flex flex-col gap-1 ${className}`}>
      {label && (
        <span className="text-[10px] uppercase font-bold text-slate-400 pl-1">{label}</span>
      )}
      <div className="bg-[#1a1c1a] border-2 border-slate-700 rounded px-3 py-2 shadow-inner">
        <span className="font-mono text-emerald-500 text-lg tracking-widest drop-shadow-[0_0_2px_rgba(16,185,129,0.6)]">
          {text}
        </span>
      </div>
    </div>
  );
};
