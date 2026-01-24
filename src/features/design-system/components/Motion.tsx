import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { RefreshCw, Zap, MousePointer, Layers, Play, Bell } from 'lucide-react';

// --- Helper Components for Demos ---

const MotionBox: React.FC<{ 
  animate: boolean; 
  animationClass: string; 
  label: string; 
  color?: string 
}> = ({ animate, animationClass, label, color = 'bg-indigo-500' }) => (
  <div className="flex flex-col items-center gap-3">
    <div className="h-24 w-full bg-slate-900/50 rounded-xl border border-white/5 flex items-center justify-center overflow-hidden relative">
      <div 
        key={animate ? 'anim' : 'static'} 
        className={`w-12 h-12 rounded-lg ${color} shadow-lg ${animate ? animationClass : ''}`}
      ></div>
    </div>
    <span className="text-xs font-medium text-slate-500">{label}</span>
  </div>
);

const StaggerItem: React.FC<{ delay: number; show: boolean }> = ({ delay, show }) => (
  <div 
    className={`
      flex items-center gap-3 p-3 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-white/5 shadow-sm
      transition-all duration-500 ease-out transform
      ${show ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}
    `}
    style={{ transitionDelay: `${delay}ms` }}
  >
    <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center">
      <Bell size={14} className="text-indigo-600 dark:text-indigo-400" />
    </div>
    <div className="h-2 w-24 bg-slate-200 dark:bg-slate-700 rounded"></div>
  </div>
);

// --- Main Motion Page ---

export const Motion: React.FC = () => {
  const [replayDuration, setReplayDuration] = useState(0);
  const [replayEasing, setReplayEasing] = useState(0);
  const [showStagger, setShowStagger] = useState(false);
  const [activeTransition, setActiveTransition] = useState<'fade' | 'slide' | 'zoom' | null>(null);

  useEffect(() => {
    // Auto-play stagger demo loop
    const interval = setInterval(() => {
      setShowStagger(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3">
          <Zap className="text-amber-500" /> Motion System
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
          Motion communicates hierarchy, feedback, and status. In Vibe NASA, animations are 
          <strong> purposeful, mechanical, and precise</strong>—mimicking aerospace instrumentation.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* 1. Duration & Speed */}
        <Card 
          title="Duration & Speed" 
          subtitle="Consistent timing scales for different component sizes."
          action={<Button size="sm" variant="ghost" onClick={() => setReplayDuration(p => p + 1)} leftIcon={<RefreshCw size={14}/>}>Replay</Button>}
        >
          <div className="space-y-6 pt-2">
            {[
              { label: 'Fast (150ms)', desc: 'Micro-interactions, Hover, Toggles', duration: 'duration-150', width: 'w-full' },
              { label: 'Medium (300ms)', desc: 'Modals, Drawers, Dropdowns', duration: 'duration-300', width: 'w-3/4' },
              { label: 'Slow (500ms)', desc: 'Page Transitions, Large Areas', duration: 'duration-500', width: 'w-1/2' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-xs uppercase tracking-wider font-medium text-slate-500">
                  <span>{item.label}</span>
                </div>
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    key={replayDuration}
                    className={`h-full bg-indigo-500 rounded-full transition-all ease-out ${item.duration} ${replayDuration >= 0 ? item.width : 'w-0'}`}
                    style={{ width: replayDuration % 2 === 0 ? '0%' : undefined }} 
                    // Hack to reset animation: we rely on key change usually, but width toggle works for simple CSS transition
                  />
                  {/* Actual implementation for the demo to work cleanly on click */}
                  <div 
                     key={`anim-${replayDuration}`}
                     className={`h-full bg-indigo-500 rounded-full animate-[shimmer_2s_infinite]`}
                     style={{ 
                       animation: `fillWidth ${idx === 0 ? '0.15s' : idx === 1 ? '0.3s' : '0.5s'} ease-out forwards`,
                       width: '0%' 
                     }} 
                  />
                </div>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
          <style>{`
            @keyframes fillWidth { from { width: 0%; } to { width: 100%; } }
          `}</style>
        </Card>

        {/* 2. Easing Curves */}
        <Card 
          title="Easing Curves" 
          subtitle="Mechanical feel vs Natural feel."
          action={<Button size="sm" variant="ghost" onClick={() => setReplayEasing(p => p + 1)} leftIcon={<Play size={14}/>}>Play</Button>}
        >
          <div className="grid grid-cols-1 gap-6 pt-4">
             <div className="space-y-2">
               <div className="flex justify-between text-xs text-slate-500">
                 <span>Linear (Machine)</span>
                 <span>ease-linear</span>
               </div>
               <div className="h-12 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-white/5 relative flex items-center px-2">
                 <div key={replayEasing} className="w-8 h-8 rounded bg-cyan-500 shadow-sm animate-[moveRight_2s_linear_infinite]" />
               </div>
             </div>

             <div className="space-y-2">
               <div className="flex justify-between text-xs text-slate-500">
                 <span>Ease Out (Standard)</span>
                 <span>ease-out</span>
               </div>
               <div className="h-12 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-white/5 relative flex items-center px-2">
                 <div key={replayEasing} className="w-8 h-8 rounded-full bg-indigo-500 shadow-sm animate-[moveRight_2s_ease-out_infinite]" />
               </div>
             </div>

             <div className="space-y-2">
               <div className="flex justify-between text-xs text-slate-500">
                 <span>Spring / Bounce (Alerts)</span>
                 <span>cubic-bezier(...)</span>
               </div>
               <div className="h-12 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-white/5 relative flex items-center px-2">
                 <div key={replayEasing} className="w-8 h-8 rounded-lg bg-rose-500 shadow-sm animate-[moveRight_2s_cubic-bezier(0.34,1.56,0.64,1)_infinite]" />
               </div>
             </div>
          </div>
          <style>{`
            @keyframes moveRight { 
              0%, 15% { transform: translateX(0); } 
              45%, 100% { transform: translateX(calc(100% + 280px)); } 
            }
            @media (max-width: 640px) {
               @keyframes moveRight { 
                0%, 15% { transform: translateX(0); } 
                45%, 100% { transform: translateX(200px); } 
              }
            }
          `}</style>
        </Card>

      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* 3. Transitions */}
        <Card title="Entrance Transitions" className="lg:col-span-2">
          <div className="flex gap-4 mb-8">
            <Button size="sm" variant={activeTransition === 'fade' ? 'primary' : 'outline'} onClick={() => setActiveTransition('fade')}>Fade</Button>
            <Button size="sm" variant={activeTransition === 'slide' ? 'primary' : 'outline'} onClick={() => setActiveTransition('slide')}>Slide Up</Button>
            <Button size="sm" variant={activeTransition === 'zoom' ? 'primary' : 'outline'} onClick={() => setActiveTransition('zoom')}>Zoom</Button>
            <Button size="sm" variant="ghost" onClick={() => setActiveTransition(null)}>Reset</Button>
          </div>
          
          <div className="h-64 bg-slate-50 dark:bg-slate-950 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center relative overflow-hidden">
             {!activeTransition && <span className="text-slate-400 text-sm">Select a transition type</span>}
             
             {activeTransition === 'fade' && (
               <div key="fade" className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl animate-[fadeIn_0.5s_ease-out_forwards]">
                  <h4 className="font-bold text-lg mb-2 dark:text-white">Fade In</h4>
                  <p className="text-slate-500 text-sm">Opacity change only.</p>
               </div>
             )}
             
             {activeTransition === 'slide' && (
               <div key="slide" className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl animate-[slideUp_0.4s_cubic-bezier(0.16,1,0.3,1)_forwards]">
                  <h4 className="font-bold text-lg mb-2 dark:text-white">Slide Up</h4>
                  <p className="text-slate-500 text-sm">Translate Y + Fade.</p>
               </div>
             )}

             {activeTransition === 'zoom' && (
               <div key="zoom" className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl animate-[zoomIn_0.3s_cubic-bezier(0.34,1.56,0.64,1)_forwards]">
                  <h4 className="font-bold text-lg mb-2 dark:text-white">Zoom In</h4>
                  <p className="text-slate-500 text-sm">Scale 0.95 to 1.00.</p>
               </div>
             )}
          </div>
          <style>{`
            @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
            @keyframes zoomIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          `}</style>
        </Card>

        {/* 4. Choreography */}
        <Card title="Choreography (Stagger)" subtitle="Sequential loading for lists.">
           <div className="space-y-3 pt-4">
              <div className="flex justify-between items-center mb-4">
                 <span className="text-xs font-medium text-slate-500 uppercase">Notification List</span>
                 <Badge variant={showStagger ? 'success' : 'neutral'} size="sm">{showStagger ? 'Visible' : 'Hidden'}</Badge>
              </div>
              <div className="space-y-2 min-h-[220px]">
                 <StaggerItem delay={0} show={showStagger} />
                 <StaggerItem delay={100} show={showStagger} />
                 <StaggerItem delay={200} show={showStagger} />
                 <StaggerItem delay={300} show={showStagger} />
              </div>
           </div>
        </Card>

      </div>

      {/* 5. Micro-interactions */}
      <div>
        <h3 className="text-lg font-display font-medium text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <MousePointer size={18} /> Micro-interactions
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          
          <Card title="Scale on Click" className="flex flex-col items-center justify-center text-center">
             <div className="py-8">
               <button className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg shadow-lg active:scale-95 transition-transform duration-100 ease-in-out">
                 Click Me
               </button>
               <p className="mt-4 text-xs text-slate-400">active:scale-95</p>
             </div>
          </Card>

          <Card title="Lift on Hover" className="flex flex-col items-center justify-center text-center">
             <div className="py-8">
               <div className="w-32 h-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out flex items-center justify-center cursor-default">
                 <span className="text-sm font-medium">Hover Me</span>
               </div>
               <p className="mt-4 text-xs text-slate-400">hover:-translate-y-1</p>
             </div>
          </Card>

          <Card title="Continuous (Status)" className="flex flex-col items-center justify-center text-center">
             <div className="py-8 relative">
               <div className="relative">
                 <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
                 <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-75"></div>
               </div>
               <p className="mt-8 text-xs text-slate-400">animate-ping (Radar)</p>
             </div>
          </Card>

        </div>
      </div>

    </div>
  );
};