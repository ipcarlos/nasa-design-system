import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Sparkles, Layers, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';
import { Switch } from '@/components/ui/Switch';
import { Slider } from '@/components/ui/Slider';

export const Effects: React.FC = () => {
  const [showGlow, setShowGlow] = useState(true);
  const [glassOpacity, setGlassOpacity] = useState(40);

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3">
          <Sparkles className="text-amber-500" /> Effects & Depth
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
          We use lighting effects to create hierarchy in the deep space environment. 
          Neon glows highlight active states, while shadows and blur create layering.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Shadows / Glows */}
        <Card 
          title="Neon Glows" 
          subtitle="Simulates emitted light from active components."
          action={<Switch checked={showGlow} onChange={setShowGlow} label="Active" />}
        >
          <div className="space-y-8 py-8 flex flex-col items-center bg-slate-50 dark:bg-slate-950/50 rounded-lg">
             <button 
                className={`
                   px-8 py-4 bg-blue-600 text-white rounded-lg font-medium transition-all duration-300
                   ${showGlow ? 'shadow-[0_0_20px_rgba(99,102,241,0.6)] scale-105' : 'shadow-none scale-100 opacity-80'}
                `}
             >
                Primary Thruster
             </button>
             
             <div className="flex gap-4">
                <div className={`w-3 h-3 rounded-full bg-blue-500 transition-shadow duration-300 ${showGlow ? 'shadow-[0_0_10px_rgba(16,185,129,0.8)]' : ''}`}></div>
                <div className={`w-3 h-3 rounded-full bg-cyan-500 transition-shadow duration-300 ${showGlow ? 'shadow-[0_0_10px_rgba(6,182,212,0.8)]' : ''}`}></div>
                <div className={`w-3 h-3 rounded-full bg-rose-500 transition-shadow duration-300 ${showGlow ? 'shadow-[0_0_10px_rgba(239,68,68,0.8)]' : ''}`}></div>
             </div>
          </div>
        </Card>

        {/* Glassmorphism */}
        <Card title="Glassmorphism" subtitle="Simulates transparent HUD screens.">
           <div className="pt-2 mb-6">
              <Slider 
                label={`Opacity: ${glassOpacity}%`}
                value={glassOpacity}
                min={0}
                max={100}
                onChange={(e) => setGlassOpacity(Number(e.target.value))}
              />
           </div>

           <div className="relative h-64 rounded-xl overflow-hidden flex items-center justify-center border border-slate-200 dark:border-slate-800">
             {/* Background Pattern */}
             <div className="absolute inset-0 bg-slate-900">
                <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,rgba(15,23,42,1)_0%,rgba(30,41,59,1)_100%)]"></div>
                <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full blur-[60px] opacity-60 animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-sky-500 rounded-full blur-[60px] opacity-60 animate-pulse" style={{ animationDelay: '1s' }}></div>
             </div>
             
             {/* Glass Card */}
             <div 
               className="relative z-10 w-72 p-6 backdrop-blur-xl border border-white/20 rounded-xl text-white transition-colors duration-200"
               style={{ backgroundColor: `rgba(15, 23, 42, ${glassOpacity / 100})` }}
             >
               <div className="flex items-center gap-3 mb-3">
                 <Layers size={20} className="text-cyan-400" />
                 <h4 className="font-bold text-lg">HUD Panel</h4>
               </div>
               <p className="text-xs text-slate-300 leading-relaxed">
                 Backdrop blur creates separation without completely blocking the environment. 
                 Adjust opacity to balance readability and context.
               </p>
               <div className="mt-4 flex gap-2">
                 <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                   <div className="h-full w-2/3 bg-cyan-400"></div>
                 </div>
               </div>
             </div>
           </div>
        </Card>

      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Operational States" subtitle="Glow sparingly to signal urgency.">
          <div className="grid gap-4">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 p-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">Nominal Systems</p>
                <p className="text-sm text-slate-900 dark:text-white font-semibold">All clear</p>
              </div>
              <Badge variant="success">Stable</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-amber-200/60 dark:border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/10 p-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-amber-700/80">Advisory</p>
                <p className="text-sm text-slate-900 dark:text-white font-semibold">Thermal spike</p>
              </div>
              <Badge variant="warning">Watch</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border-rose-200 dark:border-rose-500/30 bg-rose-50/60 dark:bg-rose-500/10 p-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-rose-700/80">Critical</p>
                <p className="text-sm text-slate-900 dark:text-white font-semibold">Prop valve anomaly</p>
              </div>
              <div className={`flex items-center gap-2 text-rose-500 ${showGlow ? 'drop-shadow-[0_0_12px_rgba(244,63,94,0.7)]' : ''}`}>
                <AlertTriangle size={16} />
                <span className="text-xs font-semibold">Abort ready</span>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Focus & Hover" subtitle="Readable and accessible controls.">
          <div className="space-y-5">
            <Input label="Command Input" placeholder="Type a new heading..." />
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" leftIcon={<Zap size={16} />}>Execute</Button>
              <Button variant="outline">Simulate</Button>
              <Button variant="ghost">Dismiss</Button>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-900/40 p-4 text-xs text-slate-500">
              Use focus rings on every actionable element. Reserve glow for critical actions only.
            </div>
          </div>
        </Card>
      </div>

      {/* Elevation Stacks */}
      <Card title="Elevation (Z-Index)" subtitle="Creating hierarchy through shadows and layering.">
         <div className="grid md:grid-cols-3 gap-8 py-8 px-4">
            
            {/* Level 1 */}
            <div className="group flex flex-col items-center gap-4">
               <div className="w-32 h-32 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-white/5 flex items-center justify-center transition-transform group-hover:-translate-y-1">
                  <span className="text-xs font-mono text-slate-400">Level 1</span>
               </div>
               <p className="text-xs text-center text-slate-500">Cards, Inputs</p>
            </div>

            {/* Level 2 */}
            <div className="group flex flex-col items-center gap-4">
               <div className="w-32 h-32 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-white/5 flex items-center justify-center transition-transform group-hover:-translate-y-1">
                  <span className="text-xs font-mono text-slate-400">Level 2</span>
               </div>
               <p className="text-xs text-center text-slate-500">Dropdowns, Popovers</p>
            </div>

            {/* Level 3 */}
            <div className="group flex flex-col items-center gap-4">
               <div className="w-32 h-32 bg-white dark:bg-slate-800 rounded-lg shadow-2xl border border-slate-200 dark:border-white/5 flex items-center justify-center transition-transform group-hover:-translate-y-1">
                  <span className="text-xs font-mono text-slate-400">Level 3</span>
               </div>
               <p className="text-xs text-center text-slate-500">Modals, Drawers</p>
            </div>

         </div>
      </Card>

      <Card title="Safety Contrast" subtitle="High contrast callouts for critical guidance.">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-500">
              <ShieldCheck size={14} />
              Verified
            </div>
            <p className="mt-2 text-sm text-slate-900 dark:text-white font-semibold">Range safety ready</p>
          </div>
          <div className="rounded-xl border border-amber-200/70 dark:border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/10 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-700/80">
              <AlertTriangle size={14} />
              Advisory
            </div>
            <p className="mt-2 text-sm text-slate-900 dark:text-white font-semibold">Wind shear trending up</p>
          </div>
          <div className="rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50/60 dark:bg-rose-500/10 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-rose-700/80">
              <AlertTriangle size={14} />
              Critical
            </div>
            <p className="mt-2 text-sm text-slate-900 dark:text-white font-semibold">Fuel line pressure drop</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
