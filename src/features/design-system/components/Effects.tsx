import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Sparkles, Layers } from 'lucide-react';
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
                   px-8 py-4 bg-indigo-600 text-white rounded-lg font-medium transition-all duration-300
                   ${showGlow ? 'shadow-[0_0_20px_rgba(99,102,241,0.6)] scale-105' : 'shadow-none scale-100 opacity-80'}
                `}
             >
                Primary Thruster
             </button>
             
             <div className="flex gap-4">
                <div className={`w-3 h-3 rounded-full bg-emerald-500 transition-shadow duration-300 ${showGlow ? 'shadow-[0_0_10px_rgba(16,185,129,0.8)]' : ''}`}></div>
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
                <div className="absolute top-10 left-10 w-32 h-32 bg-indigo-500 rounded-full blur-[60px] opacity-60 animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500 rounded-full blur-[60px] opacity-60 animate-pulse" style={{ animationDelay: '1s' }}></div>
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
    </div>
  );
};