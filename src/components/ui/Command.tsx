import React, { useState, useEffect, useRef } from 'react';
import { Search, Command as CommandIcon, ArrowRight, File, Settings, User, Rocket } from 'lucide-react';
import { Kbd } from './Kbd';

interface CommandItem {
  id: string;
  label: string;
  group: string;
  icon?: React.ReactNode;
  shortcut?: string[];
  action: () => void;
}

interface CommandPaletteProps {
  items?: CommandItem[]; // Optional prop if we want to pass specific items, otherwise use defaults
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ items: propItems }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Default items if none provided
  const defaultItems: CommandItem[] = [
    { id: '1', label: 'Launch New Mission', group: 'Actions', icon: <Rocket size={14} />, action: () => console.log('Launch') },
    { id: '2', label: 'View Telemetry', group: 'Actions', icon: <File size={14} />, action: () => console.log('Telemetry') },
    { id: '3', label: 'System Settings', group: 'General', icon: <Settings size={14} />, shortcut: ['S'], action: () => console.log('Settings') },
    { id: '4', label: 'User Profile', group: 'General', icon: <User size={14} />, shortcut: ['P'], action: () => console.log('Profile') },
  ];

  const items = propItems || defaultItems;

  const filteredItems = items.filter(item => 
    item.label.toLowerCase().includes(query.toLowerCase()) || 
    item.group.toLowerCase().includes(query.toLowerCase())
  );

  // Keyboard Event Listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // List Navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
        setIsOpen(false);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] px-4">
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={() => setIsOpen(false)}
      />
      
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[60vh]">
        {/* Search Header */}
        <div className="flex items-center px-4 border-b border-slate-100 dark:border-white/5">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            ref={inputRef}
            className="flex-1 bg-transparent border-none outline-none py-4 px-4 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <div className="hidden sm:flex">
            <Kbd className="text-[10px]">ESC</Kbd>
          </div>
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="py-6 text-center text-sm text-slate-500">No results found.</div>
          ) : (
            <>
              {/* Grouping Logic simplified for demo: just mapping */}
              {filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => {
                    item.action();
                    setIsOpen(false);
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`
                    flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer text-sm transition-colors
                    ${index === selectedIndex 
                      ? 'bg-indigo-600 text-white' 
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <span className={index === selectedIndex ? 'text-indigo-200' : 'text-slate-400'}>
                      {item.icon || <CommandIcon size={14} />}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  
                  {item.shortcut && (
                    <div className="flex gap-1">
                      {item.shortcut.map(key => (
                        <span key={key} className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                          index === selectedIndex 
                            ? 'bg-indigo-500 border-indigo-400 text-white' 
                            : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                        }`}>
                          {key}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </>
          )}
        </div>
        
        {/* Footer */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-100 dark:border-white/5 text-[10px] text-slate-400 flex justify-between">
           <span><strong>{filteredItems.length}</strong> commands available</span>
           <div className="flex gap-2">
             <span>Navigate <span className="font-mono">↑↓</span></span>
             <span>Select <span className="font-mono">↵</span></span>
           </div>
        </div>
      </div>
    </div>
  );
};