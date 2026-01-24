
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { Colors } from './components/guide/Colors';
import { Typography } from './components/guide/Typography';
import { Spacing } from './components/guide/Spacing';
import { Effects } from './components/guide/Effects';
import { Layout } from './components/guide/Layout';
import { Motion } from './components/guide/Motion';
import { ComponentShowcase } from './components/guide/ComponentShowcase';
import { Dashboard } from './components/views/Dashboard';
import { Profile } from './components/views/Profile';
import { Login } from './components/pages/Login';
import { Palette, Type, Box, LayoutDashboard, Rocket, Menu, X, ChevronRight, Ruler, Sparkles, LayoutGrid, Zap, Sun, Moon, LogOut, File } from 'lucide-react';
import { Switch } from './components/ui/Switch';
import { Avatar } from './components/ui/Avatar';
import { ToastProvider } from './components/ui/Toast';
import { CommandPalette } from './components/ui/Command';

const SidebarItem: React.FC<{ to: string; icon: React.ReactNode; label: string; active: boolean; onClick?: () => void }> = ({ to, icon, label, active, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`
      flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group
      ${active 
        ? 'bg-indigo-50 text-indigo-600 border border-indigo-200 dark:bg-indigo-600/10 dark:text-indigo-400 dark:border-indigo-500/20 shadow-sm dark:shadow-[0_0_15px_rgba(99,102,241,0.1)]' 
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/50'
      }
    `}
  >
    <span className={`transition-colors ${active ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'}`}>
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

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false); // Default to Light Mode as requested

  // Effect to toggle the 'dark' class on the HTML element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-200 font-sans transition-colors duration-300 selection:bg-indigo-500/30 selection:text-indigo-900 dark:selection:text-indigo-200">
      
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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Rocket className="text-white" size={20} />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-slate-900 dark:text-white tracking-tight">Vibe NASA</h1>
            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium tracking-wider uppercase bg-indigo-50 dark:bg-indigo-950/50 px-1.5 py-0.5 rounded border border-indigo-200 dark:border-indigo-500/20">Design System</span>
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
                  ? 'bg-indigo-50 border border-indigo-200 dark:bg-indigo-900/20 dark:border-indigo-500/30' 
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
            <Rocket className="text-indigo-600 dark:text-indigo-500" size={20} />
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

export default function App() {
  return (
    <Router>
      <ToastProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/login" element={<Login />} />
            <Route path="/colors" element={<Colors />} />
            <Route path="/typography" element={<Typography />} />
            <Route path="/spacing" element={<Spacing />} />
            <Route path="/effects" element={<Effects />} />
            <Route path="/layout" element={<Layout />} />
            <Route path="/motion" element={<Motion />} />
            <Route path="/components" element={<ComponentShowcase />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </ToastProvider>
    </Router>
  );
}
