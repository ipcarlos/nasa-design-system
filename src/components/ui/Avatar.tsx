import React from 'react';

interface AvatarProps {
  src?: string;
  alt?: string;
  fallback: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'busy' | 'offline';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ src, alt, fallback, size = 'md', status, className = '' }) => {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-base",
    xl: "h-20 w-20 text-xl"
  };

  const statusColors = {
    online: "bg-emerald-500",
    busy: "bg-rose-500",
    offline: "bg-slate-500"
  };

  return (
    <div className={`relative inline-block ${sizes[size]} ${className}`}>
      <div className="relative overflow-hidden rounded-full bg-slate-800 border border-white/10 flex items-center justify-center font-medium text-slate-300 w-full h-full">
        {src ? (
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <span>{fallback}</span>
        )}
      </div>
      {status && (
        <span className={`absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-slate-950 ${statusColors[status]}`} />
      )}
    </div>
  );
};