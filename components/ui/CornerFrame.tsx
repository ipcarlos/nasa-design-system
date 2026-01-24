
import React from 'react';

interface CornerFrameProps {
  children: React.ReactNode;
  className?: string;
  borderColor?: string;
}

export const CornerFrame: React.FC<CornerFrameProps> = ({ 
  children, 
  className = '',
  borderColor = 'border-indigo-500' 
}) => {
  return (
    <div className={`relative p-6 bg-slate-50/50 dark:bg-slate-900/50 ${className}`}>
      {/* Top Left */}
      <div className={`absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 ${borderColor}`} />
      
      {/* Top Right */}
      <div className={`absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 ${borderColor}`} />
      
      {/* Bottom Left */}
      <div className={`absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 ${borderColor}`} />
      
      {/* Bottom Right */}
      <div className={`absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 ${borderColor}`} />
      
      {children}
    </div>
  );
};
