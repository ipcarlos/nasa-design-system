
import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  position?: 'left' | 'right';
}

export const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, title, children, footer, position = 'right' }) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return createPortal(
    <>
        {/* Backdrop */}
        <div 
          className={`
            fixed inset-0 z-[99] bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300
            ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
          `}
          onClick={onClose}
          aria-hidden="true"
          data-testid="drawer-backdrop"
        />
        
        {/* Panel */}
        <div 
          className={`
            fixed top-0 bottom-0 z-[100] w-full max-w-md bg-white dark:bg-slate-900 shadow-2xl
            transition-transform duration-300 ease-in-out border-l border-slate-200 dark:border-white/10
            ${position === 'right' ? 'right-0' : 'left-0'}
            ${isOpen 
                ? 'translate-x-0' 
                : position === 'right' ? 'translate-x-full' : '-translate-x-full'
            }
          `}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-white/5">
              <h3 className="text-lg font-display font-medium text-slate-900 dark:text-white">{title}</h3>
              <button
                onClick={onClose}
                className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                aria-label="Close panel"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              {children}
            </div>
            {footer && (
              <div className="px-6 py-4 border-t border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-slate-950/50">
                {footer}
              </div>
            )}
          </div>
        </div>
    </>,
    document.body
  );
};
