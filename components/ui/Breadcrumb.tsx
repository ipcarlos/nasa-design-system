import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  showHome?: boolean;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, showHome = true }) => {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
        {showHome && (
          <li>
            <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center">
              <Home size={14} />
            </Link>
          </li>
        )}
        
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center space-x-2">
              {(showHome || index > 0) && <ChevronRight size={14} className="text-slate-300 dark:text-slate-600" />}
              {item.href && !isLast ? (
                <Link 
                  to={item.href}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={`font-medium ${isLast ? 'text-slate-900 dark:text-white' : ''}`}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};