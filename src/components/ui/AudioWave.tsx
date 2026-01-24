
import React, { useEffect, useRef } from 'react';

interface AudioWaveProps {
  bars?: number;
  active?: boolean;
  color?: string;
  height?: number;
  className?: string;
  variant?: 'default' | 'centered' | 'mirrored';
}

export const AudioWave: React.FC<AudioWaveProps> = ({
  bars = 12,
  active = true,
  color = 'bg-cyan-500',
  height = 48,
  className = '',
  variant = 'default'
}) => {
  const barsArray = Array.from({ length: bars }, (_, i) => i);

  return (
    <div 
      className={`flex items-end justify-center gap-0.5 ${className}`}
      style={{ height }}
      role="img"
      aria-label={active ? 'Audio wave active' : 'Audio wave inactive'}
    >
      {barsArray.map((i) => {
        const baseDelay = i * 0.08;
        const randomHeight = 20 + Math.sin(i * 0.8) * 30 + Math.random() * 20;
        
        return (
          <div
            key={i}
            className={`w-1 rounded-full transition-all ${color} ${
              active ? 'animate-audio-wave' : 'opacity-30'
            }`}
            style={{
              height: active ? `${randomHeight}%` : '20%',
              animationDelay: `${baseDelay}s`,
              animationDuration: `${0.4 + Math.random() * 0.3}s`
            }}
          />
        );
      })}
      {variant === 'mirrored' && (
        <>
          {barsArray.reverse().map((i) => {
            const baseDelay = i * 0.08;
            const randomHeight = 20 + Math.sin(i * 0.8) * 30 + Math.random() * 20;
            
            return (
              <div
                key={`mirror-${i}`}
                className={`w-1 rounded-full transition-all ${color} ${
                  active ? 'animate-audio-wave' : 'opacity-30'
                }`}
                style={{
                  height: active ? `${randomHeight}%` : '20%',
                  animationDelay: `${baseDelay}s`,
                  animationDuration: `${0.4 + Math.random() * 0.3}s`
                }}
              />
            );
          })}
        </>
      )}
    </div>
  );
};
