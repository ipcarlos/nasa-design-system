import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, Command as CommandIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/Toast';
import { Kbd } from './Kbd';
import { commandItems, CommandItem } from '@/app/commandItems';

interface CommandPaletteProps {
  items?: CommandItem[]; // Optional prop if we want to pass specific items, otherwise use defaults
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ items: propItems }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const items = propItems || commandItems;

  const normalize = (text: string) => text.toLowerCase().trim();

  const isSubsequence = (needle: string, haystack: string) => {
    let i = 0;
    let j = 0;
    while (i < needle.length && j < haystack.length) {
      if (needle[i] === haystack[j]) i += 1;
      j += 1;
    }
    return i === needle.length;
  };

  const scoreItem = (item: CommandItem, queryText: string) => {
    if (!queryText) return 0;

    const hay = normalize([item.label, item.group, ...(item.keywords || [])].join(' '));
    const label = normalize(item.label);
    const tokens = queryText.split(/\s+/).filter(Boolean);

    let score = 0;
    for (const token of tokens) {
      if (label === token) {
        score += 100;
        continue;
      }
      if (label.startsWith(token)) {
        score += 80;
        continue;
      }
      if (hay.includes(token)) {
        score += 50;
        continue;
      }
      if (isSubsequence(token, hay)) {
        score += 20;
        continue;
      }
      return null;
    }

    return score;
  };

  const filteredItems = useMemo(() => {
    const queryText = normalize(query);
    if (!queryText) return items;

    return items
      .map((item) => ({
        item,
        score: scoreItem(item, queryText)
      }))
      .filter((entry) => entry.score !== null)
      .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
      .map((entry) => entry.item);
  }, [items, query]);

  const groupOrder: CommandItem['group'][] = ['Pages', 'Components', 'Docs'];
  const groupedItems = useMemo(
    () =>
      groupOrder.map((group) => ({
        group,
        items: filteredItems
          .map((item, index) => ({ item, index }))
          .filter((entry) => entry.item.group === group)
      })),
    [filteredItems]
  );

  const handleSelect = async (item: CommandItem) => {
    if (item.action) {
      item.action();
      setIsOpen(false);
      return;
    }

    if (item.type === 'page' || item.type === 'doc') {
      if (item.href) {
        navigate(item.href);
      }
      setIsOpen(false);
      return;
    }

    if (item.type === 'component') {
      if (item.href) {
        navigate(item.href);
        setIsOpen(false);
        return;
      }

      if (item.importPath) {
        const componentName = item.componentName || item.label.replace(/[^a-zA-Z0-9]/g, '');
        const snippet = `import { ${componentName} } from '${item.importPath}';`;
        try {
          await navigator.clipboard.writeText(snippet);
          addToast({
            title: 'Import copiado',
            description: `${componentName} listo para pegar.`,
            variant: 'success'
          });
        } catch (error) {
          addToast({
            title: 'No se pudo copiar',
            description: 'Permite el acceso al portapapeles.',
            variant: 'error'
          });
        }
        setIsOpen(false);
      }
    }
  };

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
    if (!filteredItems.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        handleSelect(filteredItems[selectedIndex]);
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
            placeholder="Busca páginas, componentes o docs..."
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
            <div className="py-6 text-center text-sm text-slate-500">
              No se encontraron resultados. Prueba con nombres de páginas o componentes.
            </div>
          ) : (
            <div className="space-y-3">
              {groupedItems.map((group) =>
                group.items.length ? (
                  <div key={group.group} className="space-y-1">
                    <div className="px-3 pt-2 text-[11px] uppercase tracking-wider text-slate-400 flex items-center justify-between">
                      <span>{group.group}</span>
                      <span className="font-mono">{group.items.length}</span>
                    </div>
                    {group.items.map(({ item, index }) => (
                      <div
                        key={item.id}
                        onClick={() => handleSelect(item)}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`
                          flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer text-sm transition-colors
                          ${index === selectedIndex 
                            ? 'bg-blue-600 text-white' 
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }
                        `}
                      >
                        <div className="flex items-center gap-3">
                          <span className={index === selectedIndex ? 'text-blue-200' : 'text-slate-400'}>
                            {item.icon || <CommandIcon size={14} />}
                          </span>
                          <span>{item.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null
              )}
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-100 dark:border-white/5 text-[10px] text-slate-400 flex justify-between">
           <span><strong>{filteredItems.length}</strong> resultados</span>
           <div className="flex gap-2">
             <span>Navigate <span className="font-mono">↑↓</span></span>
             <span>Select <span className="font-mono">↵</span></span>
           </div>
         </div>
      </div>
    </div>
  );
};
