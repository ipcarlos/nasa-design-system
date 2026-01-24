import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({ items, allowMultiple = false, className = '' }) => {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(allowMultiple ? openItems : []);
    if (openItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {items.map((item) => {
        const isOpen = openItems.has(item.id);
        return (
          <div 
            key={item.id} 
            className={`
              rounded-lg border transition-all duration-200 overflow-hidden
              ${isOpen 
                ? 'bg-slate-50 border-slate-200 dark:bg-slate-900/50 dark:border-indigo-500/30' 
                : 'bg-white border-slate-200 dark:bg-slate-950 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10'
              }
            `}
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center justify-between px-4 py-3 text-left focus:outline-none"
            >
              <span className={`font-medium text-sm ${isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>
                {item.title}
              </span>
              <ChevronDown 
                size={16} 
                className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-indigo-500' : ''}`} 
              />
            </button>
            <div 
              className={`
                px-4 overflow-hidden transition-all duration-300 ease-in-out
                ${isOpen ? 'max-h-96 py-3 opacity-100' : 'max-h-0 py-0 opacity-0'}
              `}
            >
              <div className="text-sm text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-white/5 pt-3">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};