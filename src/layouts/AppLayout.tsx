import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Palette, Type, Box, LayoutDashboard, Rocket, Menu, ChevronRight, Ruler, Sparkles, LayoutGrid, Zap, Sun, Moon, LogOut, File, Map, Radar, ClipboardCheck, PackageCheck } from 'lucide-react';
import { Switch } from '@/components/ui/Switch';
import { Avatar } from '@/components/ui/Avatar';
import { CommandPalette } from '@/components/ui/Command';

interface SidebarItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ to, icon, label, active, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`
      flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group
      ${active 
        ? 'bg-blue-50 text-blue-600 border border-blue-200 dark:bg-blue-600/10 dark:text-blue-400 dark:border-blue-500/20 shadow-sm dark:shadow-[0_0_15px_rgba(99,102,241,0.1)]' 
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/50'
      }
    `}
  >
    <span className={`transition-colors ${active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'}`}>
      {icon}
    </span>
    <span className="font-medium text-sm">{label}</span>
    {active && <ChevronRight size={14} className="ml-auto opacity-50" />}
  </Link>
);

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <h3 className="px-4 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 mt-6">
    {title}
  </h3>
);

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-200 font-sans transition-colors duration-300 selection:bg-blue-500/30 selection:text-blue-900 dark:selection:text-blue-200">
      
      {/* Global Command Palette */}
      <CommandPalette />

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 h-screen w-72 
        bg-white border-r border-slate-200
        dark:bg-slate-950 dark:border-white/5 
        flex flex-col z-50 transition-all duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Rocket className="text-white" size={20} />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-slate-900 dark:text-white tracking-tight">Vibe NASA</h1>
            <span className="text-[10px] text-blue-600 dark:text-blue-400 font-medium tracking-wider uppercase bg-blue-50 dark:bg-blue-950/50 px-1.5 py-0.5 rounded border border-blue-200 dark:border-blue-500/20">Design System</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <SidebarItem 
            to="/" 
            icon={<LayoutDashboard size={18} />} 
            label="Dashboard" 
            active={isActive('/')} 
            onClick={() => setMobileMenuOpen(false)}
          />

          <SectionHeader title="Fundamentals" />
          <SidebarItem 
            to="/colors" 
            icon={<Palette size={18} />} 
            label="Colors" 
            active={isActive('/colors')}
            onClick={() => setMobileMenuOpen(false)}
          />
          <SidebarItem 
            to="/typography" 
            icon={<Type size={18} />} 
            label="Typography" 
            active={isActive('/typography')}
            onClick={() => setMobileMenuOpen(false)}
          />
          <SidebarItem 
            to="/spacing" 
            icon={<Ruler size={18} />} 
            label="Spacing" 
            active={isActive('/spacing')}
            onClick={() => setMobileMenuOpen(false)}
          />
          <SidebarItem 
            to="/effects" 
            icon={<Sparkles size={18} />} 
            label="Effects" 
            active={isActive('/effects')}
            onClick={() => setMobileMenuOpen(false)}
          />
          <SidebarItem 
            to="/layout" 
            icon={<LayoutGrid size={18} />} 
            label="Layout & Grid" 
            active={isActive('/layout')}
            onClick={() => setMobileMenuOpen(false)}
          />
          <SidebarItem 
            to="/motion" 
            icon={<Zap size={18} />} 
            label="Motion" 
            active={isActive('/motion')}
            onClick={() => setMobileMenuOpen(false)}
          />

          <SectionHeader title="Components" />
          <SidebarItem 
            to="/components" 
            icon={<Box size={18} />} 
            label="UI Library" 
            active={isActive('/components')}
            onClick={() => setMobileMenuOpen(false)}
          />

          <SectionHeader title="Pages" />
          <SidebarItem 
            to="/login" 
            icon={<File size={18} />} 
            label="Login" 
            active={isActive('/login')}
            onClick={() => setMobileMenuOpen(false)}
          />
          <SidebarItem 
            to="/mission-planner" 
            icon={<Map size={18} />} 
            label="Mission Planner" 
            active={isActive('/mission-planner')}
            onClick={() => setMobileMenuOpen(false)}
          />
          <SidebarItem 
            to="/operations-center" 
            icon={<Radar size={18} />} 
            label="Operations Center" 
            active={isActive('/operations-center')}
            onClick={() => setMobileMenuOpen(false)}
          />
          <SidebarItem 
            to="/launch-readiness" 
            icon={<ClipboardCheck size={18} />} 
            label="Launch Readiness" 
            active={isActive('/launch-readiness')}
            onClick={() => setMobileMenuOpen(false)}
          />
          <SidebarItem 
            to="/resource-logistics" 
            icon={<PackageCheck size={18} />} 
            label="Resource Logistics" 
            active={isActive('/resource-logistics')}
            onClick={() => setMobileMenuOpen(false)}
          />
        </nav>

        {/* Footer Settings & User */}
        <div className="p-4 border-t border-slate-100 dark:border-white/5 space-y-4">
          
          {/* Theme Toggle */}
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400">
              {isDarkMode ? <Moon size={16} /> : <Sun size={16} />}
              <span>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</span>
            </div>
            <Switch checked={isDarkMode} onChange={setIsDarkMode} />
          </div>

          {/* User Profile Link */}
          <div 
             onClick={() => { navigate('/profile'); setMobileMenuOpen(false); }}
             className={`
               flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors
               ${isActive('/profile') 
                  ? 'bg-blue-50 border border-blue-200 dark:bg-blue-900/20 dark:border-blue-500/30' 
                  : 'bg-slate-50 border border-slate-200 dark:bg-slate-900/50 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-slate-800'
               }
             `}
          >
            <Avatar fallback="JS" size="sm" status="online" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate">John Smith</p>
              <p className="text-xs text-slate-500 truncate">Senior Engineer</p>
            </div>
            <div className="text-slate-400 dark:text-slate-500">
               <LogOut size={16} onClick={(e) => { e.stopPropagation(); navigate('/login'); }} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-y-auto scroll-smooth">
        {/* Mobile Header */}
        <div className="lg:hidden p-4 border-b border-slate-200 dark:border-white/5 flex items-center justify-between bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <Rocket className="text-blue-600 dark:text-blue-500" size={20} />
            <span className="font-display font-bold text-slate-900 dark:text-white">Vibe NASA</span>
          </div>
          <button onClick={() => setMobileMenuOpen(true)} className="p-2 text-slate-600 dark:text-slate-400">
            <Menu size={24} />
          </button>
        </div>

        <div className="p-4 md:p-8 lg:p-12 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
};
