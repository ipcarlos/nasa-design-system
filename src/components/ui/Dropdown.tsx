import React, { useState, useRef, useEffect, createContext, useContext } from 'react';

// --- Context ---
interface DropdownContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const DropdownContext = createContext<DropdownContextType | undefined>(undefined);

// --- Hooks ---
const useDropdown = () => {
  const context = useContext(DropdownContext);
  if (!context) throw new Error('Dropdown components must be used within <Dropdown>');
  return context;
};

// --- Components ---

interface DropdownProps {
  children: React.ReactNode;
  className?: string;
}

export const Dropdown: React.FC<DropdownProps> & {
  Trigger: React.FC<{ children: React.ReactNode; className?: string }>;
  Content: React.FC<{ children: React.ReactNode; align?: 'left' | 'right'; className?: string }>;
  Item: React.FC<{ children: React.ReactNode; onClick?: () => void; className?: string; icon?: React.ReactNode }>;
  Divider: React.FC;
} = ({ children, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <DropdownContext.Provider value={{ isOpen, setIsOpen }}>
      <div ref={containerRef} className={`relative inline-block text-left ${className}`}>
        {children}
      </div>
    </DropdownContext.Provider>
  );
};

// Trigger
Dropdown.Trigger = ({ children, className = '' }) => {
  const { isOpen, setIsOpen } = useDropdown();
  return (
    <div onClick={() => setIsOpen(!isOpen)} className={`cursor-pointer ${className}`}>
      {children}
    </div>
  );
};

// Content
Dropdown.Content = ({ children, align = 'right', className = '' }) => {
  const { isOpen } = useDropdown();
  
  if (!isOpen) return null;

  const alignmentClass = align === 'right' ? 'right-0' : 'left-0';

  return (
    <div className={`
      absolute ${alignmentClass} mt-2 w-56 origin-top-right rounded-md 
      bg-white dark:bg-slate-900 shadow-lg ring-1 ring-black ring-opacity-5 dark:ring-white/10 focus:outline-none z-50
      animate-in fade-in zoom-in-95 duration-100
      ${className}
    `}>
      <div className="py-1" role="menu" aria-orientation="vertical">
        {children}
      </div>
    </div>
  );
};

// Item
Dropdown.Item = ({ children, onClick, className = '', icon }) => {
  const { setIsOpen } = useDropdown();

  const handleClick = () => {
    if (onClick) onClick();
    setIsOpen(false);
  };

  return (
    <button
      onClick={handleClick}
      className={`
        w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300
        hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white
        flex items-center gap-2 transition-colors
        ${className}
      `}
      role="menuitem"
    >
      {icon && <span className="text-slate-400 group-hover:text-slate-500">{icon}</span>}
      {children}
    </button>
  );
};

// Divider
Dropdown.Divider = () => (
  <div className="h-px my-1 bg-slate-100 dark:bg-slate-800" role="none" />
);