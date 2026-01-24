import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Ruler, ArrowRight, ArrowDown } from 'lucide-react';
import { Slider } from '@/components/ui/Slider';

export const Spacing: React.FC = () => {
  const [gapSize, setGapSize] = useState(4); // Corresponds to index in scale
  
  const scale = [
    { name: '0', px: 0, val: '0' },
    { name: '1', px: 4, val: '0.25rem' },
    { name: '2', px: 8, val: '0.5rem' },
    { name: '4', px: 16, val: '1rem' },
    { name: '6', px: 24, val: '1.5rem' },
    { name: '8', px: 32, val: '2rem' },
    { name: '12', px: 48, val: '3rem' },
  ];

  const currentSpace = scale[gapSize] || scale[3];

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3">
          <Ruler className="text-cyan-500" /> Spacing & Layout
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
          The 4px grid system creates rhythm and consistency. 
          Consistent spacing is key to the "organized dashboard" feel of Vibe NASA.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Interactive Playground */}
        <Card title="Spacing Playground" subtitle="Adjust the slider to see how spacing affects layout." className="h-full">
           <div className="space-y-8 pt-4">
              <Slider 
                 label={`Current Spacing: Space-${currentSpace.name} (${currentSpace.px}px)`}
                 min={0}
                 max={6}
                 step={1}
                 value={gapSize}
                 onChange={(e) => setGapSize(Number(e.target.value))}
              />

              {/* Visual Demo */}
              <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex flex-wrap" style={{ gap: `${currentSpace.px}px` }}>
                 <div className="bg-indigo-500 h-16 w-16 rounded-lg shadow-sm flex items-center justify-center text-white font-mono text-xs">A</div>
                 <div className="bg-purple-500 h-16 w-16 rounded-lg shadow-sm flex items-center justify-center text-white font-mono text-xs">B</div>
                 <div className="bg-cyan-500 h-16 w-16 rounded-lg shadow-sm flex items-center justify-center text-white font-mono text-xs">C</div>
                 <div className="bg-pink-500 h-16 w-16 rounded-lg shadow-sm flex items-center justify-center text-white font-mono text-xs">D</div>
              </div>

              <div className="text-xs text-slate-500 flex gap-4">
                 <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-slate-200 dark:bg-slate-700"></div>
                    <span>Element</span>
                 </div>
                 <div className="flex items-center gap-1">
                    <div className="w-3 h-3 border border-dashed border-slate-400"></div>
                    <span>Gap ({currentSpace.val})</span>
                 </div>
              </div>
           </div>
        </Card>

        {/* The Scale */}
        <Card title="The 4px Scale" subtitle="Base unit multiples.">
           <div className="space-y-4">
              {scale.slice(1).map((item) => (
                 <div key={item.name} className="flex items-center gap-4">
                    <div className="w-16 text-xs font-mono text-slate-500 text-right">Space-{item.name}</div>
                    <div 
                      className="bg-rose-400/20 border border-rose-500/30 h-6 flex items-center justify-center text-[10px] text-rose-600 dark:text-rose-300" 
                      style={{ width: `${item.px}px` }}
                    >
                       {item.px}
                    </div>
                    <div className="text-xs text-slate-400">{item.val}</div>
                 </div>
              ))}
           </div>
        </Card>

      </div>

      <Card title="Radius & Shape" subtitle="Rounding UI elements to soften the tech interface.">
         <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-4">
            <div className="flex flex-col items-center gap-3">
               <div className="w-24 h-24 bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 shadow-sm rounded-none flex items-center justify-center">
                  <span className="text-xs text-slate-400 font-mono">None</span>
               </div>
               <span className="text-sm font-medium">Sharp (0px)</span>
            </div>
            <div className="flex flex-col items-center gap-3">
               <div className="w-24 h-24 bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 shadow-sm rounded flex items-center justify-center">
                  <span className="text-xs text-slate-400 font-mono">rounded</span>
               </div>
               <span className="text-sm font-medium">Small (4px)</span>
            </div>
            <div className="flex flex-col items-center gap-3">
               <div className="w-24 h-24 bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 shadow-sm rounded-lg flex items-center justify-center">
                  <span className="text-xs text-slate-400 font-mono">rounded-lg</span>
               </div>
               <span className="text-sm font-medium">Large (8px)</span>
            </div>
            <div className="flex flex-col items-center gap-3">
               <div className="w-24 h-24 bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 shadow-sm rounded-full flex items-center justify-center">
                  <span className="text-xs text-slate-400 font-mono">full</span>
               </div>
               <span className="text-sm font-medium">Full (999px)</span>
            </div>
         </div>
      </Card>
    </div>
  );
};