import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Ruler, ArrowRight, ArrowDown } from 'lucide-react';
import { Slider } from '@/components/ui/Slider';

export const Spacing: React.FC = () => {
  const [gapSize, setGapSize] = useState(4); // Corresponds to index in scale
  const [density, setDensity] = useState<'compact' | 'default' | 'relaxed'>('default');
  
  const scale = [
    { name: '0', px: 0, val: '0' },
    { name: '1', px: 4, val: '0.25rem' },
    { name: '2', px: 8, val: '0.5rem' },
    { name: '4', px: 16, val: '1rem' },
    { name: '6', px: 24, val: '1.5rem' },
    { name: '8', px: 32, val: '2rem' },
    { name: '12', px: 48, val: '3rem' },
    { name: '16', px: 64, val: '4rem' },
  ];

  const currentSpace = scale[gapSize] || scale[3];
  const densityConfig = {
    compact: { gap: 'gap-3', padding: 'p-4', text: 'text-xs' },
    default: { gap: 'gap-4', padding: 'p-6', text: 'text-sm' },
    relaxed: { gap: 'gap-6', padding: 'p-8', text: 'text-base' },
  };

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
                 <div className="bg-blue-500 h-16 w-16 rounded-lg shadow-sm flex items-center justify-center text-white font-mono text-xs">A</div>
                 <div className="bg-sky-500 h-16 w-16 rounded-lg shadow-sm flex items-center justify-center text-white font-mono text-xs">B</div>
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

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Operational Density" subtitle="Compact for telemetry, relaxed for planning.">
          <div className="flex flex-wrap gap-2 mb-6">
            <Button
              size="sm"
              variant={density === 'compact' ? 'primary' : 'outline'}
              onClick={() => setDensity('compact')}
            >
              Compact
            </Button>
            <Button
              size="sm"
              variant={density === 'default' ? 'primary' : 'outline'}
              onClick={() => setDensity('default')}
            >
              Default
            </Button>
            <Button
              size="sm"
              variant={density === 'relaxed' ? 'primary' : 'outline'}
              onClick={() => setDensity('relaxed')}
            >
              Relaxed
            </Button>
          </div>

          <div
            className={`rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 ${densityConfig[density].padding}`}
          >
            <div className={`flex items-center justify-between ${densityConfig[density].text}`}>
              <div>
                <p className="uppercase tracking-wider text-slate-500">Mission Brief</p>
                <p className="text-slate-900 dark:text-white font-semibold">Europa Supply Run</p>
              </div>
              <Badge variant="warning">Watch</Badge>
            </div>
            <div className={`mt-4 grid ${densityConfig[density].gap} ${densityConfig[density].text}`}>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Crew Window</span>
                <span className="font-mono text-slate-900 dark:text-white">T+18h</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Payload Load</span>
                <span className="font-mono text-slate-900 dark:text-white">62%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Range Status</span>
                <span className="font-mono text-slate-900 dark:text-white">Green</span>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Gutters & Alignment" subtitle="Consistent gutters keep telemetry scannable.">
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-500">
              <span>Primary Grid</span>
              <span className="flex items-center gap-2">
                24px gutter <ArrowRight size={14} />
              </span>
            </div>
            <div className="bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700 p-4 rounded-xl">
              <div className="grid grid-cols-3 gap-6">
                <div className="h-16 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-xs text-blue-600 dark:text-blue-300">
                  Column A
                </div>
                <div className="h-16 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-xs text-cyan-600 dark:text-cyan-300">
                  Column B
                </div>
                <div className="h-16 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-xs text-rose-600 dark:text-rose-300">
                  Column C
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-500">
              <span>Secondary Stack</span>
              <span className="flex items-center gap-2">
                16px spacing <ArrowDown size={14} />
              </span>
            </div>
            <div className="space-y-4">
              <div className="h-10 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 flex items-center px-4 text-xs text-slate-500">
                Telemetry Summary
              </div>
              <div className="h-10 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 flex items-center px-4 text-xs text-slate-500">
                Crew Status
              </div>
              <div className="h-10 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 flex items-center px-4 text-xs text-slate-500">
                Anomaly Notes
              </div>
            </div>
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
