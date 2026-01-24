import React from 'react';
import { Check } from 'lucide-react';

export interface Step {
  label: string;
  description?: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep, className = '' }) => {
  return (
    <div className={`w-full ${className}`}>
      <div className="relative flex justify-between">
        {/* Connecting Line background */}
        <div className="absolute top-4 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -z-0" />
        
        {/* Active Line Progress */}
        <div 
          className="absolute top-4 left-0 h-0.5 bg-indigo-600 dark:bg-indigo-500 transition-all duration-300 ease-in-out -z-0" 
          style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isPending = index > currentStep;

          return (
            <div key={index} className="flex flex-col items-center relative z-10 group">
              <div 
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300
                  ${isCompleted 
                    ? 'bg-indigo-600 border-indigo-600 text-white' 
                    : isCurrent 
                      ? 'bg-white dark:bg-slate-900 border-indigo-600 text-indigo-600 shadow-[0_0_0_4px_rgba(99,102,241,0.2)]' 
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-400'
                  }
                `}
              >
                {isCompleted ? (
                  <Check size={14} strokeWidth={3} />
                ) : (
                  <span className="text-xs font-bold">{index + 1}</span>
                )}
              </div>
              
              <div className="mt-2 text-center">
                <div className={`text-xs font-bold uppercase tracking-wider mb-0.5 transition-colors ${isPending ? 'text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                  {step.label}
                </div>
                {step.description && (
                  <div className="text-[10px] text-slate-500 hidden sm:block max-w-[80px]">
                    {step.description}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};