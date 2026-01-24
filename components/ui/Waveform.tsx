
import React from 'react';

interface WaveformProps {
  bars?: number;
  active?: boolean;
  color?: string;
  className?: string;
  height?: number;
}

export const Waveform: React.FC<WaveformProps> = ({ 
  bars = 5, 
  active = true, 
  color = 'bg-indigo-500', 
  className = '',
  height = 24
}) => {
  return (
    <div className={`flex items-end gap-1 ${className}`} style={{ height }}>
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className={`w-1.5 rounded-sm ${color} ${active ? 'animate-wave' : 'h-1 opacity-50'}`}
          style={active ? {
            animationDelay: `${i * 0.1}s`,
            height: '100%',
          } : {}}
        />
      ))}
      <style>{`
        @keyframes wave {
          0%, 100% { height: 20%; opacity: 0.5; }
          50% { height: 100%; opacity: 1; }
        }
        .animate-wave {
          animation: wave 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
