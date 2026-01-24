import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Search, X, Check } from 'lucide-react';

export interface MultiSelectOption {
  value: string;
  label: string;
}

interface MultiSelectProps {
  label?: string;
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  error?: string;
  className?: string;
}

export const MultiSelect: React.FC<MultiSelectProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = "Select options...",
  error,
  className = ""
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter options based on search
  const filteredOptions = useMemo(() => {
    return options.filter(option => 
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [options, searchTerm]);

  // Handlers
  const handleToggle = (optionValue: string) => {
    const newValue = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : [...value, optionValue];
    onChange(newValue);
  };

  const handleSelectAll = () => {
    // Select all visible (filtered) options
    const visibleValues = filteredOptions.map(o => o.value);
    // Combine with already selected items that might not be visible (to preserve them)
    // or just replace. Usually "Select All" means select everything available in the list.
    // Let's perform a merge to be safe with current filter context.
    const newValue = Array.from(new Set([...value, ...visibleValues]));
    onChange(newValue);
  };

  const handleClearAll = () => {
    onChange([]);
  };

  const removeTag = (e: React.MouseEvent, valToRemove: string) => {
    e.stopPropagation();
    onChange(value.filter(v => v !== valToRemove));
  };

  // Derived state for display
  const selectedLabels = value.map(v => options.find(o => o.value === v)?.label || v);

  return (
    <div className={`w-full ${className}`} ref={containerRef}>
      {label && (
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
          {label}
        </label>
      )}
      
      <div className="relative">
        {/* Trigger Area */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          className={`
            w-full min-h-[42px] rounded-lg cursor-pointer
            bg-white border border-slate-200 text-slate-900
            dark:bg-slate-950 dark:border-slate-800 dark:text-slate-200
            px-3 py-2 flex items-center justify-between
            focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500
            transition-all
            ${error ? 'border-rose-500' : ''}
            ${isOpen ? 'ring-2 ring-indigo-500/50 border-indigo-500' : ''}
          `}
        >
          <div className="flex flex-wrap gap-1.5 mr-2">
            {value.length === 0 ? (
              <span className="text-slate-400 dark:text-slate-600">{placeholder}</span>
            ) : (
              selectedLabels.map((lbl, idx) => (
                <span 
                  key={idx} 
                  className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/30"
                >
                  {lbl}
                  <div 
                    onClick={(e) => removeTag(e, value[idx])}
                    className="ml-1 hover:text-indigo-900 dark:hover:text-white rounded-full cursor-pointer"
                  >
                    <X size={12} />
                  </div>
                </span>
              ))
            )}
          </div>
          <ChevronDown size={16} className={`text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-2 bg-white dark:bg-slate-900 rounded-lg shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
            
            {/* Search Bar */}
            <div className="p-2 border-b border-slate-100 dark:border-white/5">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  className="w-full bg-slate-50 dark:bg-slate-950/50 text-sm rounded-md pl-9 pr-3 py-2 outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-white placeholder:text-slate-400"
                  placeholder="Search options..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>

            {/* Options List */}
            <div className="max-h-60 overflow-y-auto custom-scrollbar p-1">
              {filteredOptions.length === 0 ? (
                <div className="p-3 text-center text-sm text-slate-500">No results found.</div>
              ) : (
                filteredOptions.map((option) => {
                  const isSelected = value.includes(option.value);
                  return (
                    <div
                      key={option.value}
                      onClick={() => handleToggle(option.value)}
                      className={`
                        flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer text-sm select-none
                        transition-colors
                        ${isSelected 
                          ? 'bg-indigo-50 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-100' 
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }
                      `}
                    >
                      <div className={`
                        w-4 h-4 rounded border flex items-center justify-center transition-colors
                        ${isSelected 
                          ? 'bg-indigo-600 border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500' 
                          : 'bg-white border-slate-300 dark:bg-slate-950 dark:border-slate-600'
                        }
                      `}>
                        {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
                      </div>
                      <span className="flex-1 truncate">{option.label}</span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Actions */}
            <div className="px-3 py-2.5 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-100 dark:border-white/5 flex justify-between text-xs font-medium">
              <button 
                onClick={handleSelectAll}
                className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
              >
                Select All
              </button>
              <button 
                onClick={handleClearAll}
                className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
              >
                Deselect All
              </button>
            </div>
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
};