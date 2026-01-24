
import React, { useState, useEffect } from 'react';

interface TypingTextProps {
  text: string;
  speed?: number;
  cursor?: boolean;
  className?: string;
  onComplete?: () => void;
}

export const TypingText: React.FC<TypingTextProps> = ({ 
  text, 
  speed = 50, 
  cursor = true, 
  className = '',
  onComplete
}) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    let timeoutId: any;

    const type = () => {
      if (i < text.length) {
        setDisplayedText(text.substring(0, i + 1));
        i++;
        timeoutId = setTimeout(type, speed);
      } else {
        if (onComplete) onComplete();
      }
    };

    timeoutId = setTimeout(type, speed);
    return () => clearTimeout(timeoutId);
  }, [text, speed, onComplete]);

  return (
    <span className={`font-mono ${className}`}>
      {displayedText}
      {cursor && <span className="animate-pulse inline-block w-2 h-4 bg-current align-middle ml-0.5" />}
    </span>
  );
};
