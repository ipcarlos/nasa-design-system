
import React, { useState, useEffect } from 'react';

interface CountDownProps {
  targetDate: string | Date; // ISO string or Date object
  onComplete?: () => void;
  className?: string;
  size?: 'sm' | 'lg';
}

export const CountDown: React.FC<CountDownProps> = ({ targetDate, onComplete, className = '', size = 'lg' }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return null;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);
      if (!remaining) {
        clearInterval(timer);
        if (onComplete) onComplete();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]); // Fixed dependency

  if (!timeLeft) {
    return <div className={`font-display font-bold text-emerald-500 ${size === 'lg' ? 'text-2xl' : 'text-lg'} ${className}`}>T-MINUS 00:00:00</div>;
  }

  const boxSize = size === 'lg' ? 'min-w-[60px] p-2' : 'min-w-[40px] p-1';
  const textSize = size === 'lg' ? 'text-2xl' : 'text-lg';
  const labelSize = size === 'lg' ? 'text-[10px]' : 'text-[8px]';
  const separatorSize = size === 'lg' ? 'text-2xl mt-2' : 'text-lg mt-1';

  const TimeUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <div className={`bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 shadow-sm ${boxSize}`}>
        <span className={`font-display font-bold text-slate-900 dark:text-white ${textSize}`}>
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className={`${labelSize} uppercase tracking-wider text-slate-500 mt-1 font-medium`}>{label}</span>
    </div>
  );

  return (
    <div className={`flex gap-2 sm:gap-3 ${className}`}>
      <TimeUnit value={timeLeft.days} label="Days" />
      <span className={`font-bold text-slate-300 dark:text-slate-600 ${separatorSize}`}>:</span>
      <TimeUnit value={timeLeft.hours} label="Hrs" />
      <span className={`font-bold text-slate-300 dark:text-slate-600 ${separatorSize}`}>:</span>
      <TimeUnit value={timeLeft.minutes} label="Mins" />
      <span className={`font-bold text-slate-300 dark:text-slate-600 ${separatorSize}`}>:</span>
      <TimeUnit value={timeLeft.seconds} label="Secs" />
    </div>
  );
};
