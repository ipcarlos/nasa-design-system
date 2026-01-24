import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Switch } from '@/components/ui/Switch';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { LayoutGrid, Monitor, Smartphone, Tablet, Sidebar, PanelTop, Columns, Copy, Check, Maximize } from 'lucide-react';

// --- Helper: Code Block with Copy ---
const CodeBlock: React.FC<{ code: string }> = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group mt-4">
      <div className="absolute right-2 top-2">
        <button 
          onClick={handleCopy}
          className="p-1.5 rounded-md bg-white/10 text-slate-400 hover:text-white hover:bg-white/20 transition-colors"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
        </button>
      </div>
      <pre className="bg-slate-950 text-slate-300 p-4 rounded-lg text-xs font-mono overflow-x-auto border border-slate-800">
        <code>{code}</code>
      </pre>
    </div>
  );
};

// --- Helper: Layout Visualizer ---
const LayoutVisualizer: React.FC<{ 
  title: string; 
  description: string; 
  code: string; 
  children: React.ReactNode 
}> = ({ title, description, code, children }) => (
  <div className="grid lg:grid-cols-2 gap-6 border border-slate-200 dark:border-white/5 rounded-xl p-6 bg-slate-50 dark:bg-slate-900/20">
    <div className="space-y-4">
      <div>
        <h4 className="font-bold text-slate-900 dark:text-white">{title}</h4>
        <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      <div className="h-64 bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 rounded-lg shadow-sm overflow-hidden relative">
        {children}
      </div>
    </div>
    <div className="flex flex-col justify-center">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Structure Code</span>
      <CodeBlock code={code} />
    </div>
  </div>
);

export const Layout: React.FC = () => {
  const [showGrid, setShowGrid] = useState(false);
  const [activePattern, setActivePattern] = useState('app-shell');

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3">
          <LayoutGrid className="text-indigo-500" /> Layout System
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
          Vibe NASA uses a fluid **12-column grid** and a set of standardized structural patterns to ensure consistency across the mission control interface.
        </p>
      </div>

      {/* Grid Visualizer */}
      <Card 
        title="12-Column Grid" 
        subtitle="The foundation of all horizontal alignment. Toggle the overlay to visualize."
        action={<Switch checked={showGrid} onChange={setShowGrid} label="Show Overlay" />}
      >
        <div className="relative min-h-[240px] bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden shadow-inner">
          
          {/* Grid Overlay */}
          <div 
            className={`
              absolute inset-0 px-4 pointer-events-none transition-opacity duration-300 z-0 flex gap-4
              ${showGrid ? 'opacity-100' : 'opacity-0'}
            `}
          >
             {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="flex-1 h-full bg-rose-500/5 dark:bg-rose-500/10 border-x border-rose-500/20 flex items-start justify-center pt-2">
                  <span className="text-[10px] text-rose-500/50">{i + 1}</span>
                </div>
             ))}
          </div>

          {/* Actual Content Mockup */}
          <div className="relative z-10 p-4 h-[460px] flex flex-col gap-4">
             {/* Header */}
             <div className="w-full h-12 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/5 flex items-center px-4">
                <div className="w-24 h-3 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
             </div>

             <div className="flex-1 grid grid-cols-12 gap-4">
                {/* Sidebar */}
                <div className="hidden md:block md:col-span-3 lg:col-span-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 rounded p-4">
                   <div className="space-y-3">
                     <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded"></div>
                     <div className="w-3/4 h-2 bg-slate-200 dark:bg-slate-700 rounded"></div>
                     <div className="w-5/6 h-2 bg-slate-200 dark:bg-slate-700 rounded"></div>
                   </div>
                </div>

                {/* Main Content */}
                <div className="col-span-12 md:col-span-9 lg:col-span-7 bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-500/20 rounded p-4 flex flex-col gap-4">
                   <div className="w-1/3 h-4 bg-indigo-200 dark:bg-indigo-500/40 rounded mb-2"></div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="h-24 bg-white dark:bg-slate-800 rounded border border-indigo-200 dark:border-indigo-500/30"></div>
                      <div className="h-24 bg-white dark:bg-slate-800 rounded border border-indigo-200 dark:border-indigo-500/30"></div>
                   </div>
                   <div className="flex-1 bg-white dark:bg-slate-800 rounded border border-indigo-200 dark:border-indigo-500/30"></div>
                </div>

                {/* Widget Column */}
                <div className="hidden lg:block lg:col-span-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 rounded p-4">
                   <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                      <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded"></div>
                   </div>
                   <div className="space-y-2">
                      <div className="h-16 bg-slate-200/50 dark:bg-slate-700/50 rounded"></div>
                      <div className="h-16 bg-slate-200/50 dark:bg-slate-700/50 rounded"></div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </Card>

      {/* Structural Patterns */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">Structural Patterns</h3>
          <p className="text-slate-500 dark:text-slate-400">Standardized layout compositions for different use cases.</p>
        </div>

        <Tabs 
          activeTab={activePattern}
          onChange={setActivePattern}
          tabs={[
            { id: 'app-shell', label: 'App Shell (Dashboard)' },
            { id: 'marketing', label: 'Stacked (Marketing)' },
            { id: 'holy-grail', label: 'Holy Grail (Feed)' },
            { id: 'split', label: 'Split Screen (Auth)' },
          ]}
        />

        {activePattern === 'app-shell' && (
          <LayoutVisualizer
            title="App Shell / Dashboard"
            description="Fixed sidebar navigation with a fluid main content area. Standard for admin interfaces."
            code={`<div className="flex h-screen bg-slate-50">
  {/* Sidebar */}
  <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
    <div className="h-16 flex items-center px-6 border-b">Logo</div>
    <nav className="flex-1 p-4">Links...</nav>
  </aside>

  {/* Main Context */}
  <div className="flex-1 flex flex-col overflow-hidden">
    {/* Topbar */}
    <header className="h-16 bg-white border-b border-slate-200 flex items-center px-6">
      Breadcrumb / User
    </header>
    
    {/* Scrollable Content */}
    <main className="flex-1 overflow-auto p-8">
      <div className="max-w-7xl mx-auto">
        Content...
      </div>
    </main>
  </div>
</div>`}
          >
            <div className="flex h-full text-[10px] text-slate-400">
               <div className="w-16 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-white/10 flex flex-col">
                  <div className="h-8 border-b border-slate-100 dark:border-white/5 flex items-center justify-center">Nav</div>
                  <div className="p-2 space-y-1">
                     <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
                     <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
                     <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
                  </div>
               </div>
               <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-950">
                  <div className="h-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-white/10 flex items-center px-4">Header</div>
                  <div className="p-4 flex-1">
                     <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 h-full rounded flex items-center justify-center">Main Area</div>
                  </div>
               </div>
            </div>
          </LayoutVisualizer>
        )}

        {activePattern === 'marketing' && (
          <LayoutVisualizer
            title="Stacked / Marketing"
            description="Vertical stacking with centered constraints. Ideal for landing pages, documentation, or simplified views."
            code={`<div className="min-h-screen flex flex-col bg-white">
  <header className="h-16 border-b flex items-center justify-center">
    <div className="w-full max-w-7xl px-4">Nav</div>
  </header>

  <main className="flex-1">
    <section className="py-20 bg-slate-50">
       <div className="max-w-5xl mx-auto px-4">Hero</div>
    </section>
    <section className="py-20">
       <div className="max-w-5xl mx-auto px-4">Content</div>
    </section>
  </main>

  <footer className="py-12 bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto px-4">Footer</div>
  </footer>
</div>`}
          >
             <div className="flex flex-col h-full overflow-y-auto text-[10px] text-slate-400 bg-white dark:bg-slate-950">
                <div className="h-8 border-b border-slate-200 dark:border-white/10 flex items-center justify-center">Header</div>
                <div className="h-24 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-center">Hero Section</div>
                <div className="flex-1 p-4 flex flex-col gap-2 items-center">
                   <div className="w-2/3 h-2 bg-slate-100 dark:bg-slate-800 rounded"></div>
                   <div className="w-2/3 h-2 bg-slate-100 dark:bg-slate-800 rounded"></div>
                   <div className="w-1/2 h-2 bg-slate-100 dark:bg-slate-800 rounded"></div>
                </div>
                <div className="h-12 bg-slate-900 dark:bg-black text-slate-500 flex items-center justify-center">Footer</div>
             </div>
          </LayoutVisualizer>
        )}

        {activePattern === 'holy-grail' && (
          <LayoutVisualizer
            title="Holy Grail / Three Column"
            description="Classic social feed or complex dashboard. Fixed sidebars with a fluid center."
            code={`<div className="min-h-screen bg-slate-50">
  <header className="h-14 sticky top-0 bg-white border-b z-10">
    Nav
  </header>
  
  <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 p-6">
    {/* Left Sidebar (Nav) */}
    <aside className="hidden md:block col-span-3">
       <div className="sticky top-24">Profile / Links</div>
    </aside>

    {/* Main Feed */}
    <main className="col-span-12 md:col-span-9 lg:col-span-6">
       <div className="space-y-4">Posts...</div>
    </main>

    {/* Right Sidebar (Widgets) */}
    <aside className="hidden lg:block col-span-3">
       <div className="sticky top-24">Trending</div>
    </aside>
  </div>
</div>`}
          >
            <div className="h-full flex flex-col text-[10px] text-slate-400 bg-slate-50 dark:bg-slate-950">
               <div className="h-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-white/10 w-full shrink-0"></div>
               <div className="flex-1 p-2 grid grid-cols-12 gap-2 overflow-hidden">
                  <div className="col-span-3 bg-white dark:bg-slate-900 rounded border border-slate-200 dark:border-white/10 h-1/2"></div>
                  <div className="col-span-6 flex flex-col gap-2 h-full overflow-hidden">
                     <div className="h-16 bg-white dark:bg-slate-900 rounded border border-slate-200 dark:border-white/10 shrink-0"></div>
                     <div className="h-16 bg-white dark:bg-slate-900 rounded border border-slate-200 dark:border-white/10 shrink-0"></div>
                     <div className="h-16 bg-white dark:bg-slate-900 rounded border border-slate-200 dark:border-white/10 shrink-0"></div>
                  </div>
                  <div className="col-span-3 bg-white dark:bg-slate-900 rounded border border-slate-200 dark:border-white/10 h-3/4"></div>
               </div>
            </div>
          </LayoutVisualizer>
        )}

        {activePattern === 'split' && (
          <LayoutVisualizer
            title="Split Screen"
            description="Ideal for Authentication (Login/Register) or Featured content. 50/50 split on desktop."
            code={`<div className="min-h-screen flex">
  {/* Left: Form Area */}
  <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 py-12 bg-white">
    <div className="w-full max-w-sm mx-auto">
      <h2>Sign In</h2>
      <form>...</form>
    </div>
  </div>

  {/* Right: Visual/Image */}
  <div className="hidden lg:block relative w-0 flex-1 bg-slate-900">
    <img src="..." className="absolute inset-0 w-full h-full object-cover" />
  </div>
</div>`}
          >
             <div className="h-full flex text-[10px]">
                <div className="w-1/2 h-full bg-white dark:bg-slate-950 flex flex-col items-center justify-center p-4">
                   <div className="w-full max-w-[80px] space-y-2">
                      <div className="h-2 w-1/2 bg-slate-200 dark:bg-slate-800 rounded mb-4"></div>
                      <div className="h-4 w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded"></div>
                      <div className="h-4 w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded"></div>
                      <div className="h-4 w-full bg-indigo-500 rounded text-white flex items-center justify-center">Login</div>
                   </div>
                </div>
                <div className="w-1/2 h-full bg-indigo-600 dark:bg-indigo-900 flex items-center justify-center text-white/50">
                   Image
                </div>
             </div>
          </LayoutVisualizer>
        )}
      </div>

      {/* Breakpoints */}
      <Card title="Responsive Breakpoints">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-200 uppercase tracking-wider text-xs border-b border-slate-200 dark:border-white/10">
              <tr>
                <th className="px-6 py-4">Prefix</th>
                <th className="px-6 py-4">Min Width</th>
                <th className="px-6 py-4">Device Context</th>
                <th className="px-6 py-4">Icon</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr className="group hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-mono text-indigo-600 dark:text-indigo-400 font-bold">sm</td>
                <td className="px-6 py-4 font-mono">640px</td>
                <td className="px-6 py-4">Large Mobiles, Landscape</td>
                <td className="px-6 py-4"><Smartphone size={18} /></td>
              </tr>
              <tr className="group hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-mono text-indigo-600 dark:text-indigo-400 font-bold">md</td>
                <td className="px-6 py-4 font-mono">768px</td>
                <td className="px-6 py-4">Tablets</td>
                <td className="px-6 py-4"><Tablet size={18} /></td>
              </tr>
              <tr className="group hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-mono text-indigo-600 dark:text-indigo-400 font-bold">lg</td>
                <td className="px-6 py-4 font-mono">1024px</td>
                <td className="px-6 py-4">Laptops, Small Desktops</td>
                <td className="px-6 py-4"><Monitor size={18} /></td>
              </tr>
              <tr className="group hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-mono text-indigo-600 dark:text-indigo-400 font-bold">xl</td>
                <td className="px-6 py-4 font-mono">1280px</td>
                <td className="px-6 py-4">Desktops (Control Room)</td>
                <td className="px-6 py-4"><LayoutGrid size={18} /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
      
    </div>
  );
};