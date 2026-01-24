import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Type, ArrowRight } from 'lucide-react';

// --- Helper Components ---

const TypeScaleRow: React.FC<{ name: string; size: string; weight: string; sample: string; className: string }> = ({ name, size, weight, sample, className }) => (
  <div className="flex flex-col md:flex-row md:items-baseline gap-4 py-6 border-b border-slate-100 dark:border-white/5 last:border-0 group">
    <div className="w-32 shrink-0">
      <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-500 transition-colors">{name}</p>
      <p className="text-xs text-slate-400 font-mono mt-1">{size} / {weight}</p>
    </div>
    <div className={`flex-1 ${className} text-slate-800 dark:text-slate-200`}>
      {sample}
    </div>
  </div>
);

// --- Main Component ---

export const Typography: React.FC = () => {
  const [previewText, setPreviewText] = useState('The quick brown fox jumps over the lazy dog');

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3">
          <Type className="text-purple-500" /> Typography
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
           We pair <strong>Inter</strong> for UI clarity with <strong>Space Grotesk</strong> for headings to evoke a futuristic, aerospace aesthetic.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card title="Display Font" subtitle="Headings & Branding">
          <div className="pt-4 space-y-4">
             <div className="text-6xl font-display font-bold text-slate-900 dark:text-white">Ag</div>
             <div>
                <p className="font-display text-2xl mb-2 text-slate-800 dark:text-slate-200">Space Grotesk</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  A proportional sans-serif typeface with a geometric foundation. 
                  Used for high-impact text, numbers, and data displays.
                </p>
             </div>
             <div className="font-display text-lg tracking-wider text-slate-400 pt-4 border-t border-slate-100 dark:border-white/5">
               ABCDEFGHIJKLMNOPQRSTUVWXYZ
             </div>
          </div>
        </Card>

        <Card title="Body Font" subtitle="UI, Text & Reading">
          <div className="pt-4 space-y-4">
             <div className="text-6xl font-sans font-medium text-slate-900 dark:text-white">Ag</div>
             <div>
                <p className="font-sans text-2xl mb-2 text-slate-800 dark:text-slate-200">Inter</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  A variable font family carefully crafted for computer screens.
                  Features a tall x-height to aid in readability of mixed-case and lower-case text.
                </p>
             </div>
             <div className="font-sans text-lg tracking-wider text-slate-400 pt-4 border-t border-slate-100 dark:border-white/5">
               ABCDEFGHIJKLMNOPQRSTUVWXYZ
             </div>
          </div>
        </Card>
      </div>

      <Card 
        title="Interactive Scale" 
        subtitle="Test the hierarchy with your own text."
        action={
          <div className="w-64">
             <Input 
               placeholder="Type something..." 
               value={previewText} 
               onChange={(e) => setPreviewText(e.target.value)} 
               className="!h-9 !py-1 !text-xs"
             />
          </div>
        }
      >
        <div className="mt-2">
          <TypeScaleRow 
            name="Display XL" 
            size="60px (3.75rem)" 
            weight="Bold (700)" 
            className="font-display font-bold text-6xl"
            sample={previewText}
          />
          <TypeScaleRow 
            name="Display L" 
            size="36px (2.25rem)" 
            weight="Bold (700)" 
            className="font-display font-bold text-4xl"
            sample={previewText}
          />
          <TypeScaleRow 
            name="Display M" 
            size="24px (1.5rem)" 
            weight="Medium (500)" 
            className="font-display font-medium text-2xl"
            sample={previewText}
          />
          <TypeScaleRow 
            name="Body Large" 
            size="18px (1.125rem)" 
            weight="Regular (400)" 
            className="font-sans text-lg"
            sample={previewText}
          />
           <TypeScaleRow 
            name="Body Base" 
            size="16px (1rem)" 
            weight="Regular (400)" 
            className="font-sans text-base"
            sample={previewText}
          />
           <TypeScaleRow 
            name="Caption" 
            size="12px (0.75rem)" 
            weight="Regular (400)" 
            className="font-sans text-xs text-slate-500"
            sample={previewText}
          />
        </div>
      </Card>

      <Card title="Context Example">
         <div className="bg-slate-50 dark:bg-slate-950 p-8 rounded-lg border border-slate-200 dark:border-white/5">
            <div className="max-w-xl mx-auto space-y-6">
               <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">Mission Update</span>
               <h1 className="font-display font-bold text-4xl text-slate-900 dark:text-white leading-tight">
                 Artemis V Completes Orbital Insertion
               </h1>
               <p className="font-sans text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                 The spacecraft successfully entered the lunar transfer orbit at 0400 hours today. 
                 Telemetry confirms all systems are nominal and the crew is preparing for the next phase.
               </p>
               <div className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white cursor-pointer hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                 Read full report <ArrowRight size={16} />
               </div>
            </div>
         </div>
      </Card>
    </div>
  );
};