import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Badge } from '@/components/ui/Badge';
import { Stepper } from '@/components/ui/Stepper';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StatusLight } from '@/components/ui/StatusLight';
import { Timeline } from '@/components/ui/Timeline';
import { Alert } from '@/components/ui/Alert';
import { useToast } from '@/components/ui/Toast';
import { 
  Rocket, 
  Globe, 
  Calendar, 
  Users, 
  Fuel, 
  Target, 
  CheckCircle, 
  Clock,
  Satellite,
  ArrowRight,
  Sparkles,
  Shield,
  Zap
} from 'lucide-react';

interface MissionData {
  name: string;
  destination: string;
  launchDate: string;
  crewSize: string;
  missionType: string;
  duration: string;
  objectives: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

const destinations = [
  { value: '', label: 'Select destination' },
  { value: 'moon', label: '🌙 Moon - Lunar Gateway' },
  { value: 'mars', label: '🔴 Mars - Olympus Station' },
  { value: 'europa', label: '🪐 Europa - Ice Research' },
  { value: 'titan', label: '🟠 Titan - Hydrocarbon Labs' },
  { value: 'asteroid', label: '☄️ Asteroid Belt - Mining Ops' },
  { value: 'iss', label: '🛰️ ISS - Low Earth Orbit' },
];

const missionTypes = [
  { value: '', label: 'Select mission type' },
  { value: 'exploration', label: 'Exploration' },
  { value: 'research', label: 'Scientific Research' },
  { value: 'supply', label: 'Supply Run' },
  { value: 'construction', label: 'Station Construction' },
  { value: 'rescue', label: 'Rescue Operation' },
  { value: 'mining', label: 'Resource Extraction' },
];

const crewOptions = [
  { value: '', label: 'Select crew size' },
  { value: '0', label: 'Unmanned / Robotic' },
  { value: '2', label: '2 Astronauts' },
  { value: '4', label: '4 Astronauts' },
  { value: '6', label: '6 Astronauts' },
  { value: '8', label: '8 Astronauts (Full Crew)' },
];

const durationOptions = [
  { value: '', label: 'Select duration' },
  { value: '7', label: '1 Week' },
  { value: '30', label: '1 Month' },
  { value: '90', label: '3 Months' },
  { value: '180', label: '6 Months' },
  { value: '365', label: '1 Year' },
  { value: '730', label: '2 Years (Long Haul)' },
];

export const MissionPlanner: React.FC = () => {
  const { addToast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [missionCreated, setMissionCreated] = useState(false);
  
  const [missionData, setMissionData] = useState<MissionData>({
    name: '',
    destination: '',
    launchDate: '',
    crewSize: '',
    missionType: '',
    duration: '',
    objectives: '',
    priority: 'medium',
  });

  const steps = [
    { label: 'Mission Info', description: 'Basic details' },
    { label: 'Parameters', description: 'Crew & duration' },
    { label: 'Objectives', description: 'Mission goals' },
    { label: 'Review', description: 'Confirm & launch' },
  ];

  const updateField = (field: keyof MissionData, value: string) => {
    setMissionData(prev => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return missionData.name && missionData.destination && missionData.launchDate;
      case 1:
        return missionData.crewSize && missionData.missionType && missionData.duration;
      case 2:
        return missionData.objectives.length > 10;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    
    // Simulate mission creation
    setTimeout(() => {
      setIsSubmitting(false);
      setMissionCreated(true);
      addToast({
        title: 'Mission Created Successfully',
        description: `${missionData.name} is now in the queue`,
        variant: 'success',
      });
    }, 2000);
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-slate-500',
      medium: 'bg-amber-500',
      high: 'bg-orange-500',
      critical: 'bg-rose-500',
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const getDestinationInfo = (dest: string) => {
    const info: Record<string, { distance: string; travelTime: string; risk: string }> = {
      moon: { distance: '384,400 km', travelTime: '3 days', risk: 'Low' },
      mars: { distance: '225M km', travelTime: '7 months', risk: 'High' },
      europa: { distance: '628M km', travelTime: '6 years', risk: 'Critical' },
      titan: { distance: '1.2B km', travelTime: '7 years', risk: 'Critical' },
      asteroid: { distance: '179M km', travelTime: '18 months', risk: 'Medium' },
      iss: { distance: '408 km', travelTime: '6 hours', risk: 'Low' },
    };
    return info[dest] || { distance: '-', travelTime: '-', risk: '-' };
  };

  if (missionCreated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-600/10 dark:bg-emerald-600/20 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 dark:bg-cyan-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 text-center p-8 w-full max-w-2xl">
          <div className="animate-in zoom-in-50 fade-in duration-500">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-emerald-500/20 border-2 border-emerald-500/50 mb-6">
              <CheckCircle className="w-12 h-12 text-emerald-400" />
            </div>
            
            <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-4">
              Mission Registered
            </h1>
            
            <Card className="backdrop-blur-xl bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 mb-6 shadow-lg">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Mission ID</span>
                  <Badge variant="primary" className="font-mono">
                    MSN-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Name</span>
                  <span className="text-slate-900 dark:text-white font-medium">{missionData.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Status</span>
                  <StatusLight status="warning" label="Pending Approval" />
                </div>
              </div>
            </Card>

            <div className="bg-white dark:bg-slate-900/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700 mb-6">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4 text-left">Mission Timeline</h3>
              <Timeline 
              items={[
                { title: 'Mission Created', description: 'Just now', status: 'completed' },
                { title: 'Director Review', description: 'Estimated 24h', status: 'current' },
                { title: 'Resource Allocation', description: 'After approval', status: 'pending' },
                { title: 'Crew Assignment', description: 'T-30 days', status: 'pending' },
                { title: 'Launch', description: missionData.launchDate, status: 'pending' },
              ]}
            />
            </div>

            <Button 
              variant="primary"
              className="mt-6"
              onClick={() => {
                setMissionCreated(false);
                setCurrentStep(0);
                setMissionData({
                  name: '',
                  destination: '',
                  launchDate: '',
                  crewSize: '',
                  missionType: '',
                  duration: '',
                  objectives: '',
                  priority: 'medium',
                });
              }}
            >
              Plan Another Mission
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-6 md:p-8">
      
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/5 dark:bg-indigo-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/5 dark:bg-purple-600/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 mb-4">
            <Rocket className="text-white w-8 h-8" />
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2">Mission Planner</h1>
          <p className="text-slate-500 dark:text-slate-400">Configure and schedule new space missions</p>
        </div>

        {/* Stepper */}
        <div className="mb-8">
          <Stepper 
            steps={steps} 
            currentStep={currentStep}
            variant="default"
          />
        </div>

        {/* Form Card */}
        <Card className="backdrop-blur-xl bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-xl dark:shadow-2xl">
          
          {/* Step 1: Mission Info */}
          {currentStep === 0 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                  <Satellite className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Mission Information</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Define the mission name and destination</p>
                </div>
              </div>

              <Input
                label="Mission Name"
                placeholder="e.g., Artemis VII, Europa Pathfinder..."
                value={missionData.name}
                onChange={(e) => updateField('name', e.target.value)}
                icon={<Sparkles size={18} />}
              />

              <Select
                label="Destination"
                options={destinations}
                value={missionData.destination}
                onChange={(e) => updateField('destination', e.target.value)}
              />

              {missionData.destination && (
                <div className="animate-in fade-in duration-300 grid grid-cols-3 gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <div className="text-center">
                    <Globe className="w-5 h-5 text-indigo-500 dark:text-indigo-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-500 dark:text-slate-400">Distance</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{getDestinationInfo(missionData.destination).distance}</p>
                  </div>
                  <div className="text-center">
                    <Clock className="w-5 h-5 text-cyan-500 dark:text-cyan-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-500 dark:text-slate-400">Travel Time</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{getDestinationInfo(missionData.destination).travelTime}</p>
                  </div>
                  <div className="text-center">
                    <Shield className="w-5 h-5 text-amber-500 dark:text-amber-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-500 dark:text-slate-400">Risk Level</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{getDestinationInfo(missionData.destination).risk}</p>
                  </div>
                </div>
              )}

              <Input
                label="Launch Date"
                type="date"
                value={missionData.launchDate}
                onChange={(e) => updateField('launchDate', e.target.value)}
                icon={<Calendar size={18} />}
              />
            </div>
          )}

          {/* Step 2: Parameters */}
          {currentStep === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-cyan-500 dark:text-cyan-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Mission Parameters</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Configure crew and timeline</p>
                </div>
              </div>

              <Select
                label="Mission Type"
                options={missionTypes}
                value={missionData.missionType}
                onChange={(e) => updateField('missionType', e.target.value)}
              />

              <Select
                label="Crew Size"
                options={crewOptions}
                value={missionData.crewSize}
                onChange={(e) => updateField('crewSize', e.target.value)}
              />

              <Select
                label="Mission Duration"
                options={durationOptions}
                value={missionData.duration}
                onChange={(e) => updateField('duration', e.target.value)}
              />

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Mission Priority</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['low', 'medium', 'high', 'critical'] as const).map((priority) => (
                    <button
                      key={priority}
                      onClick={() => updateField('priority', priority)}
                      className={`
                        px-4 py-2 rounded-lg border text-sm font-medium capitalize transition-all
                        ${missionData.priority === priority 
                          ? `${getPriorityColor(priority)} border-transparent text-white` 
                          : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-600 bg-slate-50 dark:bg-slate-800/50'
                        }
                      `}
                    >
                      {priority}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Objectives */}
          {currentStep === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-500 dark:text-purple-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Mission Objectives</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Define the goals and expected outcomes</p>
                </div>
              </div>

              <Textarea
                label="Primary Objectives"
                placeholder="Describe the main goals of this mission. Include scientific objectives, deliverables, and success criteria..."
                value={missionData.objectives}
                onChange={(e) => updateField('objectives', e.target.value)}
                rows={6}
              />

              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Zap size={16} className="text-amber-500 dark:text-amber-400" />
                <span>Tip: Be specific about measurable outcomes and milestones</span>
              </div>

              {missionData.objectives.length > 10 && (
                <Alert
                  title="Objectives Recorded"
                  description="Your mission goals have been captured. You can review them in the next step."
                  variant="info"
                />
              )}
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Review & Confirm</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Verify all mission details before submission</p>
                </div>
              </div>

              <div className="space-y-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Mission Name</span>
                  <span className="text-slate-900 dark:text-white font-medium">{missionData.name}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Destination</span>
                  <span className="text-slate-900 dark:text-white font-medium">
                    {destinations.find(d => d.value === missionData.destination)?.label || '-'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Launch Date</span>
                  <span className="text-slate-900 dark:text-white font-medium">{missionData.launchDate}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Mission Type</span>
                  <span className="text-slate-900 dark:text-white font-medium">
                    {missionTypes.find(t => t.value === missionData.missionType)?.label || '-'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Crew Size</span>
                  <span className="text-slate-900 dark:text-white font-medium">
                    {crewOptions.find(c => c.value === missionData.crewSize)?.label || '-'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400">Duration</span>
                  <span className="text-slate-900 dark:text-white font-medium">
                    {durationOptions.find(d => d.value === missionData.duration)?.label || '-'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-500 dark:text-slate-400">Priority</span>
                  <Badge className={`${getPriorityColor(missionData.priority)} capitalize`}>
                    {missionData.priority}
                  </Badge>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Objectives Summary</p>
                <p className="text-slate-900 dark:text-white text-sm leading-relaxed">{missionData.objectives}</p>
              </div>

              <Alert
                title="Ready for Submission"
                description="Once submitted, this mission will be queued for director review and resource allocation."
                variant="warning"
              />

              {/* Simulated readiness meter */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-500 dark:text-slate-400">Mission Readiness</span>
                  <span className="text-emerald-600 dark:text-emerald-400">100%</span>
                </div>
                <ProgressBar value={100} variant="success" />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700/50">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              Back
            </Button>
            
            {currentStep < steps.length - 1 ? (
              <Button
                variant="primary"
                onClick={handleNext}
                disabled={!canProceed()}
                rightIcon={<ArrowRight size={18} />}
                className="bg-indigo-600 hover:bg-indigo-500"
              >
                Continue
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handleSubmit}
                isLoading={isSubmitting}
                rightIcon={<Rocket size={18} />}
                className="bg-emerald-600 hover:bg-emerald-500"
              >
                Submit Mission
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
