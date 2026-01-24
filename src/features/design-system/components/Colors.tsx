import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Palette, Copy, Check, Info, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

// --- Helper: Interactive Color Swatch ---

const ColorSwatch: React.FC<{ name: string; value: string; className: string; textClass?: string }> = ({ name, value, className, textClass = 'text-white' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="group relative flex flex-col gap-2 cursor-pointer"
      onClick={handleCopy}
    >
      <div className={`h-24 w-full rounded-xl shadow-sm border border-black/5 dark:border-white/5 flex items-center justify-center transition-transform group-hover:scale-[1.02] ${className}`}>
        <div className={`opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center ${textClass}`}>
          {copied ? <Check size={24} /> : <Copy size={24} />}
          <span className="text-[10px] font-bold uppercase mt-1">{copied ? 'Copied' : 'Copy'}</span>
        </div>
      </div>
      <div className="flex flex-col px-1">
        <span className="text-sm font-bold text-slate-900 dark:text-white">{name}</span>
        <span className="text-xs text-slate-500 font-mono uppercase">{value}</span>
      </div>
    </div>
  );
};

// --- Helper: Context Demo ---

const ContextDemo: React.FC<{ bg: string; border: string; icon: React.ReactNode; title: string }> = ({ bg, border, icon, title }) => (
  <div className={`p-4 rounded-lg border flex items-start gap-3 ${bg} ${border}`}>
    {icon}
    <div>
      <h5 className="text-sm font-bold mb-1">System Notification</h5>
      <p className="text-xs opacity-80">This is how the {title} color behaves in a UI context.</p>
    </div>
  </div>
);

// --- Main Component ---

export const Colors: React.FC = () => {
  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3">
          <Palette className="text-indigo-500" /> Color System
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
          Inspired by deep space nebulae and high-contrast instrumentation.
          Our palette ensures legibility across the light (Launchpad) and dark (Control Room) themes.
        </p>
      </div>

      {/* Brand Colors */}
      <Card title="Brand Identity" subtitle="Primary hues used for actions, highlights and brand presence.">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-2">
          <ColorSwatch name="Primary" value="#6366f1" className="bg-indigo-500" />
          <ColorSwatch name="Secondary" value="#a855f7" className="bg-purple-500" />
          <ColorSwatch name="Accent" value="#06b6d4" className="bg-cyan-500" />
          <ColorSwatch name="Pink Nebula" value="#ec4899" className="bg-pink-500" />
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Semantic / Feedback */}
        <Card title="Semantic State" subtitle="Colors with functional meaning.">
          <div className="space-y-6 pt-2">
            <div className="grid grid-cols-2 gap-4">
              <ColorSwatch name="Success" value="#10b981" className="bg-emerald-500" />
              <ColorSwatch name="Warning" value="#f59e0b" className="bg-amber-500" />
              <ColorSwatch name="Error" value="#ef4444" className="bg-rose-500" />
              <ColorSwatch name="Info" value="#3b82f6" className="bg-blue-500" />
            </div>
            
            {/* Visual Context */}
            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-white/5 space-y-3">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-2">Usage Examples</p>
              <ContextDemo 
                bg="bg-emerald-50 dark:bg-emerald-500/10" 
                border="border-emerald-200 dark:border-emerald-500/20 text-emerald-800 dark:text-emerald-200"
                icon={<CheckCircle size={18} className="text-emerald-600 dark:text-emerald-400 mt-0.5" />}
                title="Success"
              />
              <ContextDemo 
                bg="bg-rose-50 dark:bg-rose-500/10" 
                border="border-rose-200 dark:border-rose-500/20 text-rose-800 dark:text-rose-200"
                icon={<XCircle size={18} className="text-rose-600 dark:text-rose-400 mt-0.5" />}
                title="Error"
              />
            </div>
          </div>
        </Card>

        {/* Neutrals */}
        <Card title="Neutrals (Deep Space)" subtitle="Backgrounds, borders and text.">
          <div className="space-y-6 pt-2">
            <div className="grid grid-cols-2 gap-4">
              <ColorSwatch name="Space 950" value="#020617" className="bg-slate-950" />
              <ColorSwatch name="Space 900" value="#0f172a" className="bg-slate-900" />
              <ColorSwatch name="Space 800" value="#1e293b" className="bg-slate-800" />
              <ColorSwatch name="Space 100" value="#f1f5f9" className="bg-slate-100" textClass="text-slate-900" />
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-white/5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-4">Surface Hierarchy</p>
              <div className="relative h-32 w-full bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-inner">
                <span className="absolute top-2 left-3 text-[10px] text-slate-400">Background (950)</span>
                
                <div className="w-2/3 h-2/3 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-white/5 flex items-center justify-center relative">
                   <span className="absolute top-2 left-3 text-[10px] text-slate-400">Card (900)</span>
                   
                   <div className="w-1/2 h-1/2 bg-slate-50 dark:bg-slate-800 rounded border border-slate-200 dark:border-white/5 flex items-center justify-center">
                      <span className="text-[10px] text-slate-500">Element (800)</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

      </div>
    </div>
  );
};